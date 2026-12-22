"use client";

import React, { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { WhatsAppLogo } from "@/components/ui/FloatingWhatsApp";
import { DatePicker } from "@/components/ui/DatePicker";
import { SelectMenu } from "@/components/ui/SelectMenu";
import { Reveal } from "@/components/motion/Reveal";
import { submitBookingEnquiry } from "@/app/actions/booking";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SiteSettingsData } from "@/lib/types";

const EVENT_TYPE_KEYS = [
  "Wedding",
  "Pre-wedding",
  "Haldi/Sangeet",
  "Baby shower",
  "Birthday",
  "Bridal portraits",
  "Other",
] as const;

interface BookingSectionProps {
  settings: SiteSettingsData;
  prefilledEventType?: string;
}

/** Labels arrive as "Full name *"; the form marks optional fields instead. */
function cleanLabel(label: string) {
  return label.replace(/\s*\*\s*$/, "");
}

function Field({
  id,
  label,
  optional,
  error,
  wide,
  pair,
  children,
}: {
  id: string;
  label: string;
  optional?: string;
  error?: string;
  wide?: boolean;
  /** Short field that stays half width even on phones, beside its partner. */
  pair?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "min-w-0 col-span-2" : pair ? "bk-pair min-w-0" : "min-w-0 col-span-2 sm:col-span-1"}>
      <label htmlFor={id} className="bk-label">
        <span>{cleanLabel(label)}</span>
        {optional && <span className="bk-optional">{optional}</span>}
      </label>
      {children}
      {error && <p className="bk-error">{error}</p>}
    </div>
  );
}

export function BookingSection({
  settings,
  prefilledEventType,
}: BookingSectionProps) {
  const t = useTranslations("contact"); // form labels & errors
  const tb = useTranslations("booking"); // section copy
  const locale = (useLocale() === "ta" ? "ta" : "en") as "en" | "ta";

  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const eventTypeLabels = t.raw("eventTypes") as string[];
  const budgetOptions = t.raw("budgets") as string[];
  const notes = tb.raw("notes") as string[];

  const formSchema = z.object({
    name: z.string().trim().min(2, t("errors.name")),
    phone: z
      .string()
      .trim()
      .refine(
        (v) => /^\d{10}$/.test(v.replace(/\D/g, "").slice(-10)),
        t("errors.phone"),
      ),
    email: z.string().trim().email(t("errors.email")),
    eventType: z.string().trim().min(1, t("errors.eventType")),
    budget: z.string().optional(),
    eventDate: z.string().optional(),
    venue: z.string().optional(),
    message: z.string().trim().min(10, t("errors.message")),
    website: z.string().optional(), // honeypot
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

  // "Enquire" on a service pre-selects its event type
  useEffect(() => {
    if (prefilledEventType) {
      setValue("eventType", prefilledEventType, { shouldValidate: true });
    }
  }, [prefilledEventType, setValue]);

  const currentValues = useWatch({ control });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    try {
      const result = await submitBookingEnquiry({ ...values, locale });
      if (result.ok) {
        setSubmitted(true);
      } else if (result.errorCode === "rateLimit") {
        setServerError(t("errors.rateLimit"));
      } else {
        setServerError(t("errors.generic"));
      }
    } catch {
      // No connection, or the server could not be reached
      setServerError(t("errors.generic"));
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    [
      "Hello IPhotographz!",
      currentValues.name ? `Name: ${currentValues.name}` : null,
      currentValues.eventType ? `Event: ${currentValues.eventType}` : null,
      currentValues.eventDate ? `Date: ${currentValues.eventDate}` : null,
      currentValues.venue ? `Venue: ${currentValues.venue}` : null,
      currentValues.budget ? `Budget: ${currentValues.budget}` : null,
      currentValues.message ? `Details: ${currentValues.message}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return (
    <section
      id="booking"
      className="bg-white px-3 pt-[72px] sm:px-5 md:pt-[112px]"
    >
      <div className="relative isolate overflow-hidden rounded-[28px] bg-[#0b0b0b] text-white md:rounded-[36px]">
        {/* Backdrop photo, dimmed like the About screen */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image
            src={settings.sectionImages.bookingBackdrop}
            alt=""
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-[#0b0908]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_10%,rgba(0,0,0,0.65)_80%)]" />
        </div>

        <div className="container-apple grid grid-cols-1 gap-14 py-[96px] md:py-[136px] lg:grid-cols-12 lg:gap-16">
          {/* Left: invitation */}
          <div className="min-w-0 lg:col-span-5 lg:pt-6">
            <Reveal>
              <p className="mono-label !text-white/60 before:!bg-white/40">
                {tb("label")}
              </p>
              <h2 className="bk-title mt-8">{tb("title")}</h2>
              <p className="bk-title-soft mt-3">{tb("titleSoft")}</p>
              <p className="mt-8 max-w-md text-[15px] leading-[1.75] text-white/65">
                {tb("intro")}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="mt-10 space-y-3.5">
                {notes.map((n) => (
                  <li
                    key={n}
                    className="flex items-center gap-3.5 text-[14px] text-white/80"
                  >
                    <span className="bk-check">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {n}
                  </li>
                ))}
              </ul>

              <div className="bk-direct mt-12">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
                  {tb("whatsappLead")}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bk-wa"
                  >
                    <WhatsAppLogo className="h-4 w-4" />
                    {tb("whatsappCta")}
                  </a>
                  {!settings.phone.startsWith("[") && (
                    <a
                      href={`tel:${settings.phone.replace(/\s/g, "")}`}
                      className="bk-call"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {settings.phone}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: the form on frosted glass */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <motion.div layout className="bk-card">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-14 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#111] text-white shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                      <Check className="h-7 w-7" />
                    </span>
                    <h3 className="bk-card-title mt-6">{t("successTitle")}</h3>
                    <p className="mt-3 max-w-md text-[15px] leading-[1.65] text-[#5c5c5c]">
                      {t("successBody")}
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bk-wa bk-wa-solid"
                      >
                        <WhatsAppLogo className="h-4 w-4" />
                        {t("chatWhatsApp")}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          reset();
                          setSubmitted(false);
                        }}
                        className="bk-ghost"
                      >
                        {t("sendAnother")}
                      </button>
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
                    className="space-y-7"
                  >
                    <div>
                      <h3 className="bk-card-title">{t("formTitle")}</h3>
                      <p className="mt-2 text-[14px] text-[#7a7a7a]">
                        {t("formSubtitle")}
                      </p>
                    </div>

                    {/* Honeypot */}
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                      {...register("website")}
                    />

                    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4">
                      <Field
                        id="booking-name"
                        label={t("fullName")}
                        error={errors.name?.message}
                        wide
                      >
                        <input
                          id="booking-name"
                          type="text"
                          autoComplete="name"
                          placeholder={t("fullNamePlaceholder")}
                          aria-invalid={!!errors.name}
                          className="bk-input"
                          {...register("name")}
                        />
                      </Field>

                      <Field
                        id="booking-phone"
                        label={t("phone")}
                        error={errors.phone?.message}
                      >
                        <div
                          className="bk-input-group"
                          aria-invalid={!!errors.phone}
                        >
                          <span className="bk-prefix">+91</span>
                          <input
                            id="booking-phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            placeholder={t("phonePlaceholder")}
                            aria-invalid={!!errors.phone}
                            className="bk-input bk-input-bare"
                            {...register("phone")}
                          />
                        </div>
                      </Field>

                      <Field
                        id="booking-email"
                        label={t("email")}
                        error={errors.email?.message}
                      >
                        <input
                          id="booking-email"
                          type="email"
                          autoComplete="email"
                          placeholder={t("emailPlaceholder")}
                          aria-invalid={!!errors.email}
                          className="bk-input"
                          {...register("email")}
                        />
                      </Field>

                      <Field
                        pair
                        id="booking-eventType"
                        label={t("eventType")}
                        error={errors.eventType?.message}
                      >
                        <input type="hidden" {...register("eventType")} />
                        <SelectMenu
                          id="booking-eventType"
                          value={currentValues.eventType ?? ""}
                          onChange={(v) =>
                            setValue("eventType", v, {
                              shouldValidate: true,
                              shouldDirty: true,
                            })
                          }
                          options={EVENT_TYPE_KEYS.map((key, idx) => ({
                            value: key,
                            label: eventTypeLabels[idx] || key,
                          }))}
                          placeholder={t("selectEventType")}
                          invalid={!!errors.eventType}
                        />
                      </Field>

                      <Field
                        pair
                        id="booking-date"
                        label={t("eventDate")}
                        optional={t("optional")}
                      >
                        <input type="hidden" {...register("eventDate")} />
                        <DatePicker
                          id="booking-date"
                          value={currentValues.eventDate ?? ""}
                          onChange={(v) =>
                            setValue("eventDate", v, { shouldDirty: true })
                          }
                          locale={locale}
                          placeholder={t("datePlaceholder")}
                          labels={{
                            clear: t("dateClear"),
                            today: t("dateToday"),
                            prev: t("datePrev"),
                            next: t("dateNext"),
                          }}
                        />
                      </Field>

                      <Field
                        id="booking-venue"
                        label={t("venue")}
                        optional={t("optional")}
                      >
                        <input
                          id="booking-venue"
                          type="text"
                          placeholder={t("venuePlaceholder")}
                          className="bk-input"
                          {...register("venue")}
                        />
                      </Field>

                      <Field
                        id="booking-budget"
                        label={t("budget")}
                        optional={t("optional")}
                      >
                        <input type="hidden" {...register("budget")} />
                        <SelectMenu
                          id="booking-budget"
                          value={currentValues.budget ?? ""}
                          onChange={(v) =>
                            setValue("budget", v, { shouldDirty: true })
                          }
                          options={budgetOptions.map((b) => ({
                            value: b,
                            label: b,
                          }))}
                          placeholder={t("selectBudget")}
                        />
                      </Field>

                      <Field
                        id="booking-vision"
                        label={t("vision")}
                        error={errors.message?.message}
                        wide
                      >
                        <textarea
                          id="booking-vision"
                          rows={4}
                          placeholder={t("visionPlaceholder")}
                          aria-invalid={!!errors.message}
                          className="bk-input bk-textarea"
                          {...register("message")}
                        />
                      </Field>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex flex-col items-start gap-3 rounded-[12px] bg-red-50 p-4 text-[13px] text-red-700"
                      >
                        <p>{serverError}</p>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bk-wa"
                        >
                          <WhatsAppLogo className="h-4 w-4" />
                          {t("chatWhatsApp")}
                        </a>
                      </div>
                    )}

                    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:gap-6">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bk-submit"
                      >
                        <span>
                          {isSubmitting ? t("submitting") : t("submit")}
                        </span>
                        <span className="bk-submit-icon" aria-hidden="true">
                          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                        </span>
                      </button>
                      <p className="text-[12px] leading-relaxed text-[#9a9a9a]">
                        {t("privacyNote")}
                      </p>
                    </div>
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
