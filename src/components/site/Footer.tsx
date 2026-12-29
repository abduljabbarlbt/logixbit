import { Link } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Linkedin, MapPin, Phone, Twitter, Youtube } from "lucide-react";

import { CONTACT, FOOTER_SERVICES, OFFICES } from "@/lib/site-data";

import { Logo } from "./Header";

// Add each profile's address here to turn its icon into a link.
const SOCIALS = [
  { name: "Facebook", icon: Facebook, url: "" },
  { name: "LinkedIn", icon: Linkedin, url: "" },
  { name: "X (Twitter)", icon: Twitter, url: "" },
  { name: "YouTube", icon: Youtube, url: "" },
  { name: "Instagram", icon: Instagram, url: "" },
];

export function Footer() {
  const heading = "text-sm font-semibold uppercase tracking-wider text-navy-foreground";
  const link = "text-sm text-navy-muted transition-colors hover:text-navy-foreground";
  return (
    <footer className="border-t border-navy-border bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-block rounded-lg bg-background px-3 py-2">
            <Logo className="h-9" />
          </div>
          <p className="mt-4 text-sm font-semibold text-navy-foreground">Serving Smart Solutions</p>
          <p className="mt-2 text-sm leading-relaxed text-navy-muted">
            Custom websites, e-commerce stores, mobile apps, business software, and results-driven
            digital marketing—helping startups and businesses worldwide grow online from idea to
            launch.
          </p>
          <ul className="mt-5 flex gap-2">
            {SOCIALS.map((s) => {
              const cls =
                "flex size-9 items-center justify-center rounded-lg border border-navy-border text-navy-muted transition-colors hover:text-navy-foreground";
              return (
                <li key={s.name}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className={cls}>
                      <s.icon className="size-4" />
                    </a>
                  ) : (
                    <span title={s.name} className={cls}>
                      <s.icon className="size-4" aria-hidden="true" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h3 className={heading}>Services</h3>
          <ul className="mt-4 space-y-3">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.label}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={link}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={heading}>Company</h3>
          <ul className="mt-4 space-y-4">
            {OFFICES.map((o) => (
              <li key={o.city} className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary-foreground/70" />
                <div className="text-sm">
                  <p className="font-medium text-navy-foreground">{o.city}</p>
                  <p className="text-navy-muted">{o.address}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={heading}>Get in Touch</h3>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center gap-3 text-lg font-semibold text-navy-foreground hover:underline"
          >
            <Phone className="size-5 shrink-0" />
            {CONTACT.phone}
          </a>
          <p className="mt-2 text-sm text-navy-muted">Call or WhatsApp · Worldwide Services</p>
          <Link
            to="/"
            hash="contact"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start Your Project
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
      <div className="border-t border-navy-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-navy-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Logixbit. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
