import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema, isEmail } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { fullName, contact, service, budget, details, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: fullName,
      contact,
      service,
      budget: budget ?? null,
      details,
    });
    if (error) {
      console.error("contact submission insert failed", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot or a check: stored, not emailed

    // Emails the project's owner on every run, in the preview too.
    const result = await notifyOwner(
      {
        subject: "New Logixbit website enquiry",
        text: `Name: ${fullName}\nContact: ${contact}\nLooking for: ${service}\nBudget: ${budget ?? "Not specified"}\n\n${details}`,
        ...(isEmail(contact) ? { replyTo: contact.trim() } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
