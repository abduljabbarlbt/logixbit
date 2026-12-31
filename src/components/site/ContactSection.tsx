import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, Clock, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { CONTACT } from "@/lib/site-data";

import { Eyebrow, container } from "./Section";

const REASONS = [
  {
    title: "Fast Turnaround",
    text: "Guaranteed response with project ideas & pricing within 1 business day.",
  },
  {
    title: "Zero-Pressure Consultation",
    text: "Honest advice on whether a custom build or ready-made solution fits your budget best.",
  },
  {
    title: "One Dedicated Team",
    text: "Strategy, design, development, and digital marketing under one roof.",
  },
  {
    title: "100% Confidentiality",
    text: "NDA protection available upon request before you share sensitive details.",
  },
];

type Errors = Partial<Record<"fullName" | "contact" | "service" | "details", string>>;

function LeadForm() {
  const send = useServerFn(submitContact);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const mutation = useMutation({ mutationFn: send });

  if (mutation.data?.ok) {
    return (
      <div role="status" className="flex flex-col items-center py-12 text-center">
        <CheckCircle2 className="size-12 text-teal" />
        <h3 className="mt-4 text-2xl font-bold">Thanks — your message is in.</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          We’ll get back to you within 1 business day.
        </p>
      </div>
    );
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      fullName: String(fd.get("fullName") ?? ""),
      contact: String(fd.get("contact") ?? ""),
      service,
      ...(budget ? { budget } : {}),
      details: String(fd.get("details") ?? ""),
      website: String(fd.get("website") ?? ""),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "fullName" || key === "contact" || key === "service" || key === "details") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => setFailed(!res.ok),
        onError: () => setFailed(true),
      },
    );
  }

  const err = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <Label htmlFor="lead-fullName">Full Name*</Label>
        <Input
          id="lead-fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="e.g., Sarah Ahmed"
          maxLength={100}
          aria-invalid={!!errors.fullName}
          className="mt-2 h-11"
        />
        {err("fullName")}
      </div>
      <div>
        <Label htmlFor="lead-contact">Work Email or WhatsApp Number*</Label>
        <Input
          id="lead-contact"
          name="contact"
          type="text"
          placeholder="you@company.com or +1 555 012 3456"
          maxLength={255}
          aria-invalid={!!errors.contact}
          className="mt-2 h-11"
        />
        {err("contact")}
      </div>
      <div>
        <Label htmlFor="lead-service">What Are You Looking For?*</Label>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger id="lead-service" aria-invalid={!!errors.service} className="mt-2 h-11 w-full">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {SERVICE_OPTIONS.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {err("service")}
      </div>
      <div>
        <Label htmlFor="lead-budget">Estimated Budget (Optional)</Label>
        <Select value={budget} onValueChange={setBudget}>
          <SelectTrigger id="lead-budget" className="mt-2 h-11 w-full">
            <SelectValue placeholder="Select a range" />
          </SelectTrigger>
          <SelectContent>
            {BUDGET_OPTIONS.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="lead-details">Project Details*</Label>
        <Textarea
          id="lead-details"
          name="details"
          rows={4}
          maxLength={3000}
          placeholder="Tell us briefly about your business, goals, or timeline..."
          aria-invalid={!!errors.details}
          className="mt-2"
        />
        {err("details")}
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          Sorry, your message could not be sent. Please try again or reach us on WhatsApp.
        </p>
      ) : null}
      <Button type="submit" disabled={mutation.isPending} className="h-12 w-full text-base">
        {mutation.isPending ? "Sending…" : "Get My Free Estimate & Ideas"}
        {mutation.isPending ? null : <ArrowRight />}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        No spam, no obligation. We’ll get back to you within 1 business day.
      </p>
    </form>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-surface py-20 sm:py-24">
      <div className={container}>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Contact Us | Logixbit — Serving Smart Solutions</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            Let’s Build Something Great Together
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Have a website, custom software, mobile app, or ready-to-launch POS/ERP system in mind?
            Share a few details below and our team will reply within one business day with tailored
            ideas, a clear roadmap, and a budget-friendly estimate.
          </p>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="text-xl font-bold">Why Reach Out to Logixbit?</h3>
            <ul className="mt-6 space-y-5">
              {REASONS.map((r) => (
                <li key={r.title} className="flex gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-teal" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">{r.title}:</span> {r.text}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl border border-border bg-card p-6">
              <p className="text-sm font-semibold">For Quick Questions</p>
              <ul className="mt-4 space-y-4 text-sm">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-3 font-medium hover:text-primary"
                  >
                    <Mail className="size-4 shrink-0 text-primary" />
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 font-medium hover:text-primary"
                  >
                    <MessageCircle className="size-4 shrink-0 text-teal" />
                    WhatsApp / Phone: {CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="size-4 shrink-0" />
                  Worldwide Remote Delivery • Mon–Sat
                </li>
              </ul>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
