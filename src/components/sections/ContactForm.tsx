"use client";

import React, { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal } from "@/components/motion/Reveal";
import { submitBookingEnquiry } from "@/app/actions/booking";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SiteSettingsData } from "@/lib/types";
import { cn } from "@/lib/utils";

const EVENT_TYPE_KEYS = [
  "Wedding",
  "Pre-wedding",
  "Haldi/Sangeet",
  "Baby shower",
  "Birthday",
  "Bridal portraits",
  "Other",
] as const;

interface ContactFormProps {
  settings: SiteSettingsData;
  prefilledEventType?: string;
}

export function ContactForm({
  settings,
  prefilledEventType,
}: ContactFormProps) {
  const t = useTranslations("contact");
  const locale = (useLocale() === "ta" ? "ta" : "en") as "en" | "ta";

  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const eventTypeLabels = t.raw("eventTypes") as string[];
  const budgetOptions = t.raw("budgets") as string[];

  const formSchema = z.object({
    name: z.string().trim().min(2, t("errors.name")),
    phone: z
      .string()
      .trim()
      .refine(
        (v) => /^\d{10}$/.test(v.replace(/\D/g, "").slice(-10)),
        t("errors.phone")
      ),
    email: z.string().trim().email(t("errors.email")),
    eventType: z.string().trim().min(1, t("errors.eventType")),
    budget: z.string().optional(),
    eventDate: z.string().optional(),
    venue: z.string().optional(),
    message: z.string().trim().min(10, t("errors.message")),
    website: z.string().optional(),
  });

  type FormValues = z.infer<typeof formSchema>;

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      eventType: prefilledEventType || "",
      budget: "",
      eventDate: "",
      venue: "",
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    if (prefilledEventType) {
      setValue("eventType", prefilledEventType, { shouldValidate: true });
    }
  }, [prefilledEventType, setValue]);

  const currentValues = useWatch({ control });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    const result = await submitBookingEnquiry({
      ...values,
      locale,
    });
    if (result.ok) {
      setSubmitted(true);
    } else if (result.errorCode === "rateLimit") {
      setServerError(t("errors.rateLimit"));
    } else {
      setServerError(t("errors.generic"));
    }
  };

  const prefilledWhatsAppMessage = [
    "Hello IRAI Photographz!",
    currentValues.name ? `Name: ${currentValues.name}` : null,
    currentValues.eventType ? `Event: ${currentValues.eventType}` : null,
    currentValues.eventDate ? `Date: ${currentValues.eventDate}` : null,
    currentValues.venue ? `Venue: ${currentValues.venue}` : null,
    currentValues.budget ? `Budget: ${currentValues.budget}` : null,
    currentValues.message ? `Details: ${currentValues.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    prefilledWhatsAppMessage
  );

  const conciergeRows = [
    {
      icon: MapPin,
      tint: "#f4ecdd",
      label: t("flagshipLabel"),
      value: settings.studioAddress,
    },
    {
      icon: MessageCircle,
      tint: "#dcebe0",
      label: t("whatsappLabel"),
      value: settings.whatsappNumber.startsWith("[")
        ? "wa.me/message/IRAI-CONCIERGE"
        : `wa.me/${settings.whatsappNumber.replace(/[^\d]/g, "")}`,
      href: whatsappDirectUrl,
    },
    {
      icon: Mail,
      tint: "#d6e6f5",
      label: t("emailLabel"),
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
    {
      icon: Clock,
      tint: "#f6dde3",
      label: t("hoursLabel"),
      value: settings.studioHours,
    },
  ];

  return (
    <section id="contact" className="section-pad bg-[var(--surface)]">
      <div className="container-apple space-y-12">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titlePrimary={t("titlePrimary")}
            titleMuted={t("titleMuted")}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Studio Concierge */}
          <Reveal className="lg:col-span-5">
            <div className="card-apple border border-black/[0.04] bg-[var(--bg)] p-7 sm:p-9 space-y-7">
              <div className="space-y-2">
                <h3 className="headline-card text-[var(--ink)]">
                  {t("conciergeTitle")}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[var(--muted)]">
                  {t("conciergeSubtitle")}
                </p>
              </div>

              <div className="space-y-4">
                {conciergeRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="flex items-start gap-3.5">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: row.tint }}
                      >
                        <Icon className="h-4 w-4 text-[var(--ink)]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--subtle)]">
                          {row.label}
                        </p>
                        {row.href ? (
                          <a
                            href={row.href}
                            target={row.href.startsWith("http") ? "_blank" : undefined}
                            rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="break-words text-[15px] font-medium text-[var(--ink)] hover:text-[var(--link)]"
                          >
                            {row.value}
                          </a>
                        ) : (
                          <p className="text-[15px] font-medium text-[var(--ink)]">
                            {row.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Nested Instant WhatsApp Card */}
              <div className="rounded-[18px] bg-[var(--surface)] p-5 shadow-xs border border-black/[0.04] space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[15px] font-semibold text-[var(--ink)]">
                      {t("instantTitle")}
                    </p>
                    <p className="text-[13px] text-[var(--muted)]">
                      {t("instantSubtitle")}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e8f9ee] px-2.5 py-1 text-[11px] font-semibold text-[#15803d]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--whatsapp)] animate-pulse" />
                    {t("activeBadge")}
                  </span>
                </div>

                <GlassButton
                  variant="gloss-whatsapp"
                  size="md"
                  className="w-full"
                  icon={<MessageCircle className="h-4 w-4" />}
                  iconPosition="left"
                  asChild
                >
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("chatWhatsApp")}
                  </a>
                </GlassButton>
              </div>

              {/* Trust Line */}
              <div className="flex items-center gap-2 border-t border-[var(--hairline)]/60 pt-4 text-[13px] text-[var(--muted)]">
                <span className="inline-flex shrink-0 items-center gap-0.5 text-[var(--gold)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span>{t("trustLine")}</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Reserve Your Date Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <motion.div
              layout
              className="card-apple border border-black/[0.04] bg-[var(--bg)] p-7 sm:p-9"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-14 text-center space-y-5"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8f9ee] text-[#1aa851]">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <div className="max-w-md space-y-2">
                      <h3 className="headline-card text-[var(--ink)]">
                        {t("successTitle")}
                      </h3>
                      <p className="text-[15px] leading-[1.55] text-[var(--muted)]">
                        {t("successBody")}
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <GlassButton
                        variant="gloss-whatsapp"
                        size="md"
                        icon={<MessageCircle className="h-4 w-4" />}
                        iconPosition="left"
                        asChild
                      >
                        <a
                          href={whatsappDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("chatWhatsApp")}
                        </a>
                      </GlassButton>
                      <GlassButton
                        variant="glass-dark"
                        size="md"
                        onClick={() => {
                          reset();
                          setSubmitted(false);
                        }}
                      >
                        {t("sendAnother")}
                      </GlassButton>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    <h3 className="headline-card text-[var(--ink)]">
                      {t("formTitle")}
                    </h3>

                    {/* Honeypot field */}
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                      {...register("website")}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="booking-name"
                          className="block text-[12px] font-semibold text-[var(--muted)]"
                        >
                          {t("fullName")}
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          placeholder={t("fullNamePlaceholder")}
                          className={cn(
                            "input-apple w-full",
                            errors.name && "border-red-500"
                          )}
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="text-[12px] text-red-600">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Phone (+91) */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="booking-phone"
                          className="block text-[12px] font-semibold text-[var(--muted)]"
                        >
                          {t("phone")}
                        </label>
                        <div className="flex">
                          <span className="inline-flex h-12 items-center rounded-l-[12px] border border-r-0 border-[var(--hairline)] bg-[var(--bg)] px-3 text-[14px] font-medium text-[var(--muted)]">
                            +91
                          </span>
                          <input
                            id="booking-phone"
                            type="tel"
                            inputMode="numeric"
                            placeholder={t("phonePlaceholder")}
                            className={cn(
                              "input-apple w-full rounded-l-none",
                              errors.phone && "border-red-500"
                            )}
                            {...register("phone")}
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-[12px] text-red-600">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-email"
                        className="block text-[12px] font-semibold text-[var(--muted)]"
                      >
                        {t("email")}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder={t("emailPlaceholder")}
                        className={cn(
                          "input-apple w-full",
                          errors.email && "border-red-500"
                        )}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="text-[12px] text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Event Type */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="booking-eventType"
                          className="block text-[12px] font-semibold text-[var(--muted)]"
                        >
                          {t("eventType")}
                        </label>
                        <select
                          id="booking-eventType"
                          className={cn(
                            "input-apple w-full",
                            errors.eventType && "border-red-500"
                          )}
                          {...register("eventType")}
                        >
                          <option value="">{t("selectEventType")}</option>
                          {EVENT_TYPE_KEYS.map((key, idx) => (
                            <option key={key} value={key}>
                              {eventTypeLabels[idx] || key}
                            </option>
                          ))}
                        </select>
                        {errors.eventType && (
                          <p className="text-[12px] text-red-600">
                            {errors.eventType.message}
                          </p>
                        )}
                      </div>

                      {/* Estimated Budget */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="booking-budget"
                          className="block text-[12px] font-semibold text-[var(--muted)]"
                        >
                          {t("budget")}
                        </label>
                        <select
                          id="booking-budget"
                          className="input-apple w-full"
                          {...register("budget")}
                        >
                          <option value="">{t("selectBudget")}</option>
                          {budgetOptions.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Event Date */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="booking-date"
                          className="block text-[12px] font-semibold text-[var(--muted)]"
                        >
                          {t("eventDate")}
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          className="input-apple w-full"
                          {...register("eventDate")}
                        />
                      </div>

                      {/* Venue & City */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="booking-venue"
                          className="block text-[12px] font-semibold text-[var(--muted)]"
                        >
                          {t("venue")}
                        </label>
                        <input
                          id="booking-venue"
                          type="text"
                          placeholder={t("venuePlaceholder")}
                          className="input-apple w-full"
                          {...register("venue")}
                        />
                      </div>
                    </div>

                    {/* Vision Textarea */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-vision"
                        className="block text-[12px] font-semibold text-[var(--muted)]"
                      >
                        {t("vision")}
                      </label>
                      <textarea
                        id="booking-vision"
                        rows={4}
                        placeholder={t("visionPlaceholder")}
                        className={cn(
                          "w-full rounded-[12px] border border-[var(--hairline)] bg-[var(--surface)] p-3.5 text-[16px] text-[var(--ink)] transition-shadow focus:border-[var(--link)] focus:outline-none focus:ring-4 focus:ring-[rgba(0,102,204,0.25)]",
                          errors.message && "border-red-500"
                        )}
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="text-[12px] text-red-600">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
                        {serverError}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3.5 pt-1">
                      <GlassButton
                        type="submit"
                        variant="gloss-ink"
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? t("submitting") : t("submit")}
                      </GlassButton>

                      <span className="text-[13px] font-medium text-[var(--subtle)]">
                        {t("or")}
                      </span>

                      <GlassButton
                        variant="gloss-whatsapp"
                        size="lg"
                        icon={<MessageCircle className="h-4 w-4" />}
                        iconPosition="left"
                        asChild
                      >
                        <a
                          href={whatsappDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("instantWhatsApp")}
                        </a>
                      </GlassButton>
                    </div>

                    <p className="text-[12px] text-[var(--subtle)]">
                      {t("privacyNote")}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
