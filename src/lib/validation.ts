import { z } from "zod";
import {
  accommodationOptions,
  budgetOptions,
  contactTopics,
  destinationOptions,
  safariStyleOptions,
} from "@/data/enquiry-options";

/**
 * Validation schemas shared by the browser (inline errors) and the API routes
 * (authoritative checks). Keeping one definition means both always agree.
 */

const oneOf = (values: string[], message: string) =>
  z.string().refine((value) => values.includes(value), message);

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s().-]{7,22}$/, "Enter a valid phone or WhatsApp number, including the country code.")
  .refine((value) => value.replace(/\D/g, "").length >= 7, "Enter a valid phone or WhatsApp number.");

function isTodayOrLater(value: string) {
  const time = Date.parse(`${value}T00:00:00Z`);
  if (Number.isNaN(time)) return false;
  // One-and-a-half days of slack so time zones never reject "today".
  return time >= Date.now() - 36 * 60 * 60 * 1000;
}

function isWithinThreeYears(value: string) {
  return Date.parse(`${value}T00:00:00Z`) <= Date.now() + 3 * 365 * 24 * 60 * 60 * 1000;
}

/* ---------------------------------------------------------------- */
/* Plan Your Safari                                                  */
/* ---------------------------------------------------------------- */

export const enquiryShapes = {
  about: {
    fullName: z.string().trim().min(2, "Enter your full name.").max(100),
    email: z.email("Enter a valid email address.").max(254),
    phone,
  },
  trip: {
    destinations: z
      .array(oneOf(destinationOptions.map((o) => o.value), "Choose a destination from the list."))
      .min(1, "Choose at least one destination, or select not sure yet.")
      .max(10),
    safariType: oneOf(safariStyleOptions.map((o) => o.value), "Choose a safari style."),
  },
  group: {
    startDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose your preferred start date.")
      .refine(isTodayOrLater, "Choose a start date that is today or later.")
      .refine(isWithinThreeYears, "Choose a date within the next three years."),
    datesFlexible: z.boolean(),
    adults: z.number().int().min(1, "At least one adult is needed.").max(20, "For groups above 20, please contact us directly."),
    children: z.number().int().min(0).max(10, "For more than 10 children, please contact us directly."),
    days: z.number().int().min(2, "Safaris start at 2 days.").max(30, "For trips over 30 days, please contact us directly."),
  },
  preferences: {
    accommodation: oneOf(accommodationOptions.map((o) => o.value), "Choose an accommodation style."),
    budget: oneOf(budgetOptions.map((o) => o.value), "Choose a budget range."),
  },
  final: {
    message: z.string().trim().max(2000, "Please keep this under 2,000 characters.").optional(),
    consent: z.boolean().refine((value) => value === true, "Please confirm that we may contact you about this enquiry."),
  },
} as const;

export const enquiryStepSchemas = [
  z.object(enquiryShapes.about),
  z.object(enquiryShapes.trip),
  z.object(enquiryShapes.group),
  z.object(enquiryShapes.preferences),
  z.object(enquiryShapes.final),
] as const;

export const enquirySchema = z.object({
  ...enquiryShapes.about,
  ...enquiryShapes.trip,
  ...enquiryShapes.group,
  ...enquiryShapes.preferences,
  ...enquiryShapes.final,
  safariSlug: z.string().max(80).optional(),
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

/* ---------------------------------------------------------------- */
/* Contact                                                           */
/* ---------------------------------------------------------------- */

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.email("Enter a valid email address.").max(254),
  phone: z
    .string()
    .trim()
    .max(22)
    .refine((v) => v === "" || /^\+?[\d\s().-]{7,22}$/.test(v), "Enter a valid phone number or leave this blank.")
    .optional(),
  topic: oneOf(contactTopics.map((o) => o.value), "Choose a topic."),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(3000, "Please keep this under 3,000 characters."),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
