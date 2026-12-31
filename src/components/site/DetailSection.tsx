import { Check } from "lucide-react";

import { Eyebrow, container } from "@/components/site/Section";
import type { DetailContent } from "@/lib/site-data";

export function DetailSection({
  eyebrow,
  detail,
  tone = "primary",
}: {
  eyebrow: string;
  detail: DetailContent;
  tone?: "primary" | "teal";
}) {
  const accent = tone === "teal" ? "bg-teal-soft text-teal" : "bg-primary-soft text-primary";
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">{detail.heading}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {detail.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-2xl bg-navy p-8 text-navy-foreground">
            <h3 className="text-lg font-bold">{detail.sideTitle}</h3>
            <ul className="mt-5 space-y-4">
              {detail.sideList.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {detail.items.map((item, i) => (
            <li key={item.title} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <span
                className={`flex size-10 items-center justify-center rounded-xl font-display text-sm font-bold ${accent}`}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{item.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
