import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { useState } from "react";

import { CaseStudyGrid } from "@/components/site/CaseStudies";
import { ContactSection } from "@/components/site/ContactSection";
import { HeroVisual } from "@/components/site/HeroVisual";
import { Pill, SectionHeading, container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import {
  PROCESS_STEPS,
  PRODUCTS,
  SERVICES,
  STATS,
  TESTIMONIALS,
  type PortfolioCategory,
} from "@/lib/site-data";

const TITLE = "Logixbit | Custom Web Design, Software & Digital Marketing";
const DESCRIPTION =
  "Serving smart solutions worldwide. Logixbit builds websites, e-commerce stores, custom software & mobile apps—backed by results-driven digital marketing.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

const INTRO =
  "Serving startups, small businesses, and e-commerce brands worldwide, Logixbit delivers smart, budget-friendly solutions through one dedicated tech and marketing team—taking your digital product from idea to launch and beyond.";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className={`${container} grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-24`}>
        <div>
          <p className="inline-flex rounded-full border border-border bg-surface px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
            Logixbit — Serving Smart Solutions • 10+ Years of Excellence
          </p>
          <h1 className="mt-6 text-4xl font-extrabold text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Smart Web Design, Custom Software & Digital Growth That Wins Customers.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {INTRO}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 px-6 text-base">
              <Link to="/" hash="contact">
                Get Your Free Quote <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6 text-base">
              <Link to="/services" hash="packages">
                View Startup Packages
              </Link>
            </Button>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="border-t border-border bg-background py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Our Services | Logixbit — Serving Smart Solutions"
          title="Smart Web Design, Custom Software & Digital Growth That Wins Customers"
          sub={INTRO}
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s) => (
            <li
              key={s.slug}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-float"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
              <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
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
                {s.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Banner({
  title,
  text,
  primary,
  secondary,
  tinted,
}: {
  title: string;
  text: string;
  primary: React.ReactNode;
  secondary: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <div
      className={`mt-10 flex flex-col gap-6 rounded-2xl border p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between ${
        tinted ? "border-primary/20 bg-primary-soft" : "border-border bg-card"
      }`}
    >
      <div className="max-w-2xl">
        <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
        <p className="mt-2 text-muted-foreground">{text}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        {primary}
        {secondary}
      </div>
    </div>
  );
}

function Products() {
  return (
    <section id="products" className="bg-surface py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Ready-to-Launch Products | Logixbit"
          title="Plug-and-Play Business Software — Ready to Deploy Today"
          sub="Need a proven system without waiting months for custom development? Logixbit offers budget-friendly, ready-to-deliver software products designed to automate your daily operations from day one."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <li
              key={p.slug}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-float"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                <p.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">
                <Link to="/products/$slug" params={{ slug: p.slug }} className="hover:text-primary">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 text-xs font-medium text-teal">Best for: {p.bestFor}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
              <Link
                to="/"
                hash="contact"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Request Live Demo <ArrowRight className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
        <Banner
          tinted
          title="Want Any of These Systems Customized for Your Brand?"
          text="Launch fast with our ready-made software—or let Logixbit tailor the features, branding, and integrations to fit your exact workflow."
          primary={
            <Button asChild className="h-11 px-5">
              <Link to="/" hash="contact">
                Book a Free Product Demo
              </Link>
            </Button>
          }
          secondary={
            <Button asChild variant="outline" className="h-11 px-5">
              <Link to="/" hash="contact">
                Ask About Custom Pricing
              </Link>
            </Button>
          }
        />
      </div>
    </section>
  );
}

function Portfolio() {
  const [category, setCategory] = useState<PortfolioCategory>("All Projects");
  return (
    <section id="portfolio" className="bg-background py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Our Portfolio | Logixbit Case Studies"
          title="Web Design, Custom Software & ERP Projects That Moved the Needle"
          sub="Explore real-world websites, mobile apps, POS systems, and custom software built by Logixbit to help startups and businesses grow across retail, logistics, healthcare, real estate, and SaaS."
        />
        <div className="mt-10">
          <CaseStudyGrid category={category} onCategoryChange={setCategory} />
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="outline" className="h-12 px-6 text-base">
            <Link to="/portfolio">
              Explore Full Portfolio Page <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="bg-surface py-20 sm:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Our Process | Logixbit"
          title="How We Work — A Simple, Transparent Process With No Surprises"
          sub="Whether you are launching a custom website, deploying a ready-made POS or ERP system, or scaling with digital marketing, our four-step process keeps you in full control from day one."
        />
        <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-12 hidden h-px bg-border lg:block"
          />
          {PROCESS_STEPS.map((s) => (
            <li
              key={s.number}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary font-display text-base font-bold text-primary-foreground ring-4 ring-surface">
                {s.number}
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
              <div className="mt-5">
                <Pill tone="teal">{s.deliverable}</Pill>
              </div>
            </li>
          ))}
        </ol>
        <Banner
          title="Ready to Take Step 01?"
          text="Book your free discovery call with Logixbit and get a clear roadmap and budget-friendly quote within 24 hours."
          primary={
            <Button asChild className="h-11 px-5">
              <Link to="/" hash="contact">
                Book Your Free Consultation
              </Link>
            </Button>
          }
          secondary={
            <Button asChild variant="outline" className="h-11 px-5">
              <Link to="/services" hash="packages">
                Explore Startup Packages
              </Link>
            </Button>
          }
        />
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section aria-label="Why choose Logixbit" className="bg-navy py-16 text-navy-foreground">
      <dl className={`${container} grid gap-10 sm:grid-cols-2 lg:grid-cols-4`}>
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <dd className="font-display text-5xl font-extrabold">{s.value}</dd>
            <dt className="mt-2 text-sm text-navy-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-background py-20 sm:py-24">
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

function Index() {
  return (
    <>
      <Hero />
      <Services />
      <Products />
      <Portfolio />
      <Process />
      <Stats />
      <Testimonials />
      <ContactSection />
    </>
  );
}
