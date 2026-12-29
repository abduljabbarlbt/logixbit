import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  fullName: "Sarah Ahmed",
  contact: "you@company.com",
  service: "E-Commerce Store Development",
  details: "We need an online store for our boutique.",
};

describe("contact form rules", () => {
  it("accepts a work email or a WhatsApp number, with budget optional", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, contact: "+1 555 012 3456" }).success).toBe(true);
  });

  it("requires name, contact, service and project details", () => {
    expect(contactSchema.safeParse({ ...valid, fullName: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, contact: "not a contact" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, service: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, details: "" }).success).toBe(false);
  });
});
