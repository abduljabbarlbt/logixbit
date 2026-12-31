import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { Testimonials } from "@/components/site/Testimonials";
import { container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { OFFICES, STATS } from "@/lib/site-data";

const TITLE = "About Us | Logixbit — Serving Smart Solutions";
const DESCRIPTION =
  "Logixbit is one dedicated tech and marketing team serving startups, small businesses and e-commerce brands worldwide from offices in Pakistan and Spain.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-surface py-16 sm:py-24">
        <div className={`${container} mx-auto max-w-3xl text-center`}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            About Logixbit — Serving Smart Solutions
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-balance sm:text-5xl">
            One Dedicated Team, From Idea to Launch and Beyond
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Logixbit serves startups, small businesses, and e-commerce brands worldwide with custom
            websites, e-commerce stores, mobile apps, business software, and results-driven digital
            marketing—strategy, design, development, and marketing under one roof.
          </p>
        </div>
      </section>
      <section className="bg-navy py-16 text-navy-foreground">
        <dl className={`${container} grid gap-10 sm:grid-cols-2 lg:grid-cols-4`}>
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dd className="font-display text-5xl font-extrabold">{s.value}</dd>
              <dt className="mt-2 text-sm text-navy-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>
      <section className="py-16 sm:py-20">
        <div className={container}>
          <h2 className="text-center text-3xl font-bold">Our Offices</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {OFFICES.map((o) => (
              <li key={o.city} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <MapPin className="size-6 text-primary" />
                <h3 className="mt-4 text-xl font-bold">{o.city}</h3>
                <p className="mt-2 text-muted-foreground">{o.address}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Button asChild className="h-12 px-6 text-base">
              <Link to="/" hash="contact">
                Get Your Free Quote
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <Testimonials className="border-t border-border bg-surface" />
    </>
  );
}
