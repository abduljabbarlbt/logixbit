import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { container } from "@/components/site/Section";
import { DetailSection } from "@/components/site/DetailSection";
import { Button } from "@/components/ui/button";
import { SERVICE_DETAILS, SERVICES } from "@/lib/site-data";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { title: service.title, copy: service.copy };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service | Logixbit" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} | Logixbit`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.copy },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.copy },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: () => <Missing />,
  errorComponent: ({ error }: ErrorComponentProps) => <Missing message={error instanceof Error ? error.message : "error"} />,
});

function Missing({ message }: { message?: string }) {
  return (
    <div className={`${container} py-24 text-center`}>
      <h1 className="text-3xl font-bold">{message ? "This page didn't load" : "Service not found"}</h1>
      <Link to="/services" className="mt-4 inline-block font-semibold text-primary hover:underline">
        View all services
      </Link>
    </div>
  );
}

function ServicePage() {
  const { slug } = Route.useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <Missing />;
  const detail = SERVICE_DETAILS[slug];
  const others = SERVICES.filter((s) => s.slug !== slug);
  return (
    <>
      <section className="bg-surface py-16 sm:py-24">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <service.icon className="size-6" />
            </span>
            <h1 className="mt-6 text-4xl font-extrabold text-balance sm:text-5xl">{service.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.copy}</p>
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
          <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
            <h2 className="text-lg font-bold">What’s included</h2>
            <ul className="mt-5 space-y-4">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal">
                    <Check className="size-4" />
                  </span>
                  <span className="font-medium">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {detail ? <DetailSection eyebrow="Service Details" detail={detail} tone="primary" /> : null}
      <section className="border-t border-border bg-surface py-16">
        <div className={container}>
          <h2 className="text-2xl font-bold">More from Logixbit</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <s.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>
                    <span className="block font-semibold">{s.navTitle}</span>
                    <span className="block text-sm text-muted-foreground">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
