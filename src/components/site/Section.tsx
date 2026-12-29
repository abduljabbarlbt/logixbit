import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-3 text-3xl font-bold text-balance text-foreground sm:text-4xl">{title}</h2>
      {sub ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {sub}
        </p>
      ) : null}
    </div>
  );
}

export function Pill({ children, tone = "primary" }: { children: ReactNode; tone?: "primary" | "teal" }) {
  const cls = tone === "teal" ? "bg-teal-soft text-teal" : "bg-primary-soft text-primary";
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${cls}`}>
      {children}
    </span>
  );
}

export const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
