import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  CASE_STUDIES,
  PORTFOLIO_CATEGORIES,
  type CaseStudy,
  type PortfolioCategory,
} from "@/lib/site-data";

import { Pill } from "./Section";

function Mock({ kind }: { kind: CaseStudy["mock"] }) {
  const row = "flex items-center justify-between rounded-md bg-surface px-2 py-1.5 text-[10px]";
  return (
    <div aria-hidden="true" className="bg-linear-to-br from-primary-soft to-teal-soft p-5">
      <div className="rounded-xl border border-border bg-card p-3 shadow-card">
        {kind === "erp" ? (
          <>
            <p className="text-[10px] font-semibold text-muted-foreground">Plot inventory</p>
            <div className="mt-2 grid grid-cols-8 gap-1">
              {Array.from({ length: 24 }, (_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-sm ${i % 5 === 0 ? "bg-teal" : i % 3 === 0 ? "bg-primary" : "bg-primary/15"}`}
                />
              ))}
            </div>
            <div className={`${row} mt-2`}>
              <span>Installments due</span>
              <span className="font-semibold text-primary">Auto-billed</span>
            </div>
          </>
        ) : kind === "pos" ? (
          <>
            <p className="text-[10px] font-semibold text-muted-foreground">Counter sale</p>
            <div className="mt-2 space-y-1">
              {["Item 1 × 2", "Item 2 × 1", "Item 3 × 4"].map((t) => (
                <div key={t} className={row}>
                  <span>{t}</span>
                  <span className="h-1.5 w-8 rounded-full bg-border" />
                </div>
              ))}
            </div>
            <div className="mt-2 rounded-md bg-primary py-1.5 text-center text-[10px] font-semibold text-primary-foreground">
              Checkout
            </div>
          </>
        ) : (
          <>
            <p className="text-[10px] font-semibold text-muted-foreground">Appointments</p>
            <div className="mt-2 space-y-1">
              {["09:00", "09:30", "10:00"].map((t, i) => (
                <div key={t} className={row}>
                  <span className="font-medium">{t}</span>
                  <span className={i === 1 ? "font-semibold text-teal" : "text-muted-foreground"}>
                    {i === 1 ? "Report sent" : "Booked"}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 h-1.5 w-2/3 rounded-full bg-teal/30" />
          </>
        )}
      </div>
    </div>
  );
}

export function CaseStudyGrid({
  category,
  onCategoryChange,
  showLinks = true,
}: {
  category: PortfolioCategory;
  onCategoryChange: (c: PortfolioCategory) => void;
  showLinks?: boolean;
}) {
  const shown = CASE_STUDIES.filter((c) => category === "All Projects" || c.category === category);
  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
        {PORTFOLIO_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => onCategoryChange(c)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              c === category
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="font-semibold">Case studies for {category} are being prepared.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ask us for examples from this area and we’ll share them directly.
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Request examples <ArrowRight className="size-4" />
          </Link>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <li
              key={c.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-float"
            >
              <Mock kind={c.mock} />
              <div className="flex flex-1 flex-col p-6">
                <div>
                  <Pill tone="teal">{c.category}</Pill>
                </div>
                <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-primary">{c.metric}</span>
                  <span className="text-sm text-muted-foreground">{c.metricLabel}</span>
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {c.outcome}
                </p>
                {showLinks ? (
                  <Link
                    to="/portfolio"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    View Case Study <ArrowRight className="size-4" />
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
