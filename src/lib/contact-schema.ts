import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Custom Website Design & Development",
  "E-Commerce Store Development",
  "Custom Software, Mobile App or Automation",
  "Ready-to-Launch Product (POS, ERP, School, Clinic, Lab, Pharmacy, Invoice)",
  "Digital Marketing & SEO Growth",
  "Budget-Friendly Startup Package",
] as const;

export const BUDGET_OPTIONS = [
  "Under $1,000 (Starter / Ready-to-Deploy)",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+ / Enterprise",
  "Not sure yet — need guidance",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return /^[+\d\s().-]+$/.test(value.trim()) && digits.length >= 7 && digits.length <= 15;
}

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  contact: z
    .string()
    .trim()
    .max(255)
    .refine((v) => isEmail(v) || isPhone(v), "Enter a valid email or WhatsApp number"),
  service: z.enum(SERVICE_OPTIONS, { message: "Please choose what you are looking for" }),
  budget: z.enum(BUDGET_OPTIONS).optional(),
  details: z.string().trim().min(10, "Please share a few details (at least 10 characters)").max(3000),
  // Hidden field a person leaves empty.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
