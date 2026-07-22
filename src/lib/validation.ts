import { z } from "zod";

/** Rwandan-friendly phone: allows +250…, 07…, spaces and dashes. */
const phoneRe = /^[+]?[0-9][0-9\s-]{6,15}$/;

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80),
  phone: z
    .string()
    .trim()
    .regex(phoneRe, "Enter a valid phone number (e.g. 0788 123 456)."),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Please choose a time."),
  partySize: z.coerce
    .number()
    .int()
    .min(1, "Party size must be at least 1.")
    .max(50, "For parties over 50, message us directly."),
  type: z.enum(["table", "event"]).default("table"),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;

export const subscriberSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email.").max(254),
  phone: z.string().trim().regex(phoneRe).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Consent is required." }),
});

export type SubscriberInput = z.infer<typeof subscriberSchema>;
