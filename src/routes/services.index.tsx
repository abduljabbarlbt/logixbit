import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Pill, SectionHeading, container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/site-data";

const TITLE = "Services & Startup Packages | Logixbit";
const DESCRIPTION =
  "Custom websites, e-commerce stores, custom software, mobile apps and digital marketing from one dedicated Logixbit team, plus budget-friendly startup packages.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const PACKAGES = [
  {
    name: "Starter Website",
    forWho: "For startups and small businesses getting online",
    items: ["Conversion-focused UI/UX", "Fast & mobile-responsive", "SEO-ready architecture"],
  },
  {
    name: "Online Store Launch",
    forWho: "For brands ready to sell online",
    items: ["Custom online store", "Secure payment integration", "Inventory & order sync"],
  },
  {
    name: "Launch & Grow",
    forWho: "For businesses that want customers fast",
    items: ["Website or online store", "Search engine optimization (SEO)", "PPC & social media ads"],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="bg-surface py-16 sm:py-20">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Our Services
            </p>
            <h1 className="mt-3 text-4xl font-extrabold text-balance sm:text-5xl">
              One Dedicated Tech and Marketing Team
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Smart, budget-friendly solutions that take your digital product from idea to launch
              and beyond.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <ul className={`${container} grid gap-6 md:grid-cols-2`}>
          {SERVICES.map((s) => (
            <li key={s.slug} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <s.icon className="size-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.copy}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.highlights.map((h) => (
                  <li key={h}>
                    <Pill>{h}</Pill>
                  </li>
                ))}
              </ul>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                {s.cta} <ArrowRight className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="packages" className="bg-surface py-16 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Startup Packages"
            title="Budget-Friendly Startup Packages"
            sub="Tell us what you need and we’ll send a tailored, budget-friendly quote."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((p) => (
              <li
                key={p.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-card"
              >
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.forWho}</p>
                <ul className="mt-5 flex-1 space-y-3">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-teal" />
                      {i}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 h-11">
                  <Link to="/" hash="contact">
                    Get Your Free Quote
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
