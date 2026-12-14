"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { Resend } from "resend";
import { getPayload } from "payload";
import config from "@payload-config";
import { BookingNotifyEmail } from "@/emails/BookingNotifyEmail";
import { ClientAutoReplyEmail } from "@/emails/ClientAutoReplyEmail";

const bookingSchema = z.object({
  name: z.string().trim().min(2),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, "").slice(-10))
    .refine((v) => /^\d{10}$/.test(v), "Invalid 10-digit phone"),
  email: z.string().trim().email(),
  eventType: z.string().trim().min(1),
  budget: z.string().trim().optional().default(""),
  eventDate: z.string().trim().optional().default(""),
  venue: z.string().trim().optional().default(""),
  message: z.string().trim().min(10),
  locale: z.enum(["en", "ta"]).default("en"),
  website: z.string().optional().default(""), // Honeypot
});

// Simple per-IP sliding window rate limiter (max 5 submissions per 10 mins)
const ipRateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    ipRateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRateMap.set(ip, timestamps);
  return false;
}

export async function submitBookingEnquiry(rawData: unknown): Promise<{
  ok: boolean;
  errorCode?: "validation" | "rateLimit" | "generic";
}> {
  const parsed = bookingSchema.safeParse(rawData);
  if (!parsed.success) {
    return { ok: false, errorCode: "validation" };
  }

  const data = parsed.data;

  // Honeypot triggered — silently pretend success to deter bots
  if (data.website && data.website.trim().length > 0) {
    return { ok: true };
  }

  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    hdrs.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return { ok: false, errorCode: "rateLimit" };
  }

  let notifyEmail =
    process.env.BOOKING_NOTIFY_EMAIL || "hello@iraiphotography.com";

  // 1. Save to Payload Enquiries collection when DATABASE_URL is connected
  const dbUrl = process.env.DATABASE_URL;
  const hasRealDb =
    Boolean(dbUrl) &&
    (dbUrl !== "postgresql://postgres:postgres@localhost:5432/irai_photographz" ||
      process.env.FORCE_LOCAL_DB === "true");

  if (hasRealDb) {
    try {
      const payload = await getPayload({ config });
      await payload.create({
        collection: "enquiries",
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email,
          eventType: data.eventType,
          budget: data.budget,
          eventDate: data.eventDate,
          venue: data.venue,
          message: data.message,
          locale: data.locale,
          status: "new",
        },
      });
      const siteSettings = await payload.findGlobal({
        slug: "site-settings",
      });
      if (siteSettings?.bookingNotifyEmail) {
        notifyEmail = String(siteSettings.bookingNotifyEmail);
      }
    } catch (err) {
      console.error("[Booking] Failed saving to Payload Enquiries:", err);
    }
  }

  // 2 & 3. Send Studio Notification + Client Auto-Reply via Resend
  const resendKey = process.env.RESEND_API_KEY;
  const emailFrom = process.env.EMAIL_FROM || "onboarding@resend.dev";

  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const whatsappReplyUrl = `https://wa.me/91${data.phone}?text=${encodeURIComponent(
        `Hello ${data.name}, thank you for contacting IRAI Photographz regarding your ${data.eventType}.`
      )}`;

      await resend.emails.send({
        from: `IRAI Photographz <${emailFrom}>`,
        to: [notifyEmail],
        replyTo: data.email,
        subject: `New ${data.eventType} Inquiry from ${data.name}`,
        react: BookingNotifyEmail({
          name: data.name,
          phone: data.phone,
          email: data.email,
          eventType: data.eventType,
          budget: data.budget,
          eventDate: data.eventDate,
          venue: data.venue,
          message: data.message,
          locale: data.locale,
          whatsappReplyUrl,
        }),
      });

      await resend.emails.send({
        from: `IRAI Photographz <${emailFrom}>`,
        to: [data.email],
        subject:
          data.locale === "ta"
            ? "நன்றி — IRAI Photographz உங்கள் விசாரணையைப் பெற்றது"
            : "Thank you — IRAI Photographz received your inquiry",
        react: ClientAutoReplyEmail({
          name: data.name,
          eventType: data.eventType,
          locale: data.locale,
        }),
      });
    } catch (err) {
      // Never fail the visitor response for an email delivery error
      console.error("[Booking] Resend email error (enquiry saved):", err);
    }
  }

  return { ok: true };
}
