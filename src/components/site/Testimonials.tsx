import { Quote } from "lucide-react";

import { SectionHeading, container } from "@/components/site/Section";
import { TESTIMONIALS } from "@/lib/site-data";

export function Testimonials({ className = "bg-background" }: { className?: string }) {
  return (
    <section className={`${className} py-20 sm:py-24`}>
      <div className={container}>
        <SectionHeading title="Trusted by Startups, Businesses & Agencies" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <figure className="flex h-full flex-col">
                <Quote className="size-7 text-primary/30" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary-soft font-display font-bold text-primary">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
