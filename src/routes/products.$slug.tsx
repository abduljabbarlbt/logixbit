import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Pill, container } from "@/components/site/Section";
import { DetailSection } from "@/components/site/DetailSection";
import { Button } from "@/components/ui/button";
import { PRODUCT_DETAILS, PRODUCTS } from "@/lib/site-data";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { title: product.title, copy: product.copy };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product | Logixbit" }, { name: "robots", content: "noindex" }] };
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
  component: ProductPage,
  notFoundComponent: () => <Missing />,
  errorComponent: ({ error }: ErrorComponentProps) => <Missing message={error instanceof Error ? error.message : "error"} />,
});

function Missing({ message }: { message?: string }) {
  return (
    <div className={`${container} py-24 text-center`}>
      <h1 className="text-3xl font-bold">{message ? "This page didn't load" : "Product not found"}</h1>
      <Link to="/" hash="products" className="mt-4 inline-block font-semibold text-primary hover:underline">
        View all products
      </Link>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return <Missing />;
  const detail = PRODUCT_DETAILS[slug];
  const others = PRODUCTS.filter((p) => p.slug !== slug);
  return (
    <>
      <section className="bg-surface py-16 sm:py-24">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <Pill tone="teal">Best for: {product.bestFor}</Pill>
            <h1 className="mt-5 text-4xl font-extrabold text-balance sm:text-5xl">{product.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{product.copy}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-12 px-6 text-base">
                <Link to="/" hash="contact">
                  Request Live Demo <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6 text-base">
                <Link to="/" hash="contact">
                  Ask About Custom Pricing
                </Link>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
            <span className="flex size-12 items-center justify-center rounded-xl bg-teal-soft text-teal">
              <product.icon className="size-6" />
            </span>
            <h2 className="mt-5 text-lg font-bold">What it handles</h2>
            <ul className="mt-5 space-y-4">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal">
                    <Check className="size-4" />
                  </span>
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {detail ? <DetailSection eyebrow="Product Details" detail={detail} tone="teal" /> : null}
      <section className="border-t border-border bg-surface py-16">
        <div className={container}>
          <h2 className="text-2xl font-bold">More ready-to-launch products</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="flex h-full items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-teal/40"
                >
                  <p.icon className="size-5 shrink-0 text-teal" />
                  <span className="text-sm font-semibold">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
