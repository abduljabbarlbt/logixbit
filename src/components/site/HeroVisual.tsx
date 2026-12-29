import { Search, ShoppingBag, Star, TrendingUp } from "lucide-react";

const BARS = [38, 52, 44, 66, 58, 80, 72, 94];

function Dashboard() {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-float">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium text-muted-foreground">Automation analytics</p>
          <p className="font-display text-xl font-bold">$48,290</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2 py-1 text-[11px] font-semibold text-teal">
          <TrendingUp className="size-3" /> +24%
        </span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-2">
        {BARS.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-md ${i === BARS.length - 1 ? "bg-primary" : "bg-primary/20"}`}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["Orders", "1,284"],
          ["Tasks automated", "312"],
          ["Leads", "96"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg bg-surface p-2">
            <p className="text-[10px] text-muted-foreground">{l}</p>
            <p className="text-sm font-semibold">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Storefront() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-float">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
        <span className="size-2 rounded-full bg-destructive/60" />
        <span className="size-2 rounded-full bg-chart-4" />
        <span className="size-2 rounded-full bg-teal/70" />
        <div className="ml-2 flex h-5 flex-1 items-center gap-1.5 rounded-md bg-background px-2 text-[10px] text-muted-foreground">
          <Search className="size-2.5" /> yourstore.com
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold">Your Store</p>
          <ShoppingBag className="size-4 text-muted-foreground" />
        </div>
        <div className="mt-3 rounded-xl bg-navy p-4 text-navy-foreground">
          <p className="text-[10px] uppercase tracking-wider text-navy-muted">New season</p>
          <p className="font-display text-base font-bold">Up to 30% off</p>
          <span className="mt-2 inline-block rounded-md bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
            Shop now
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["bg-primary-soft", "bg-teal-soft", "bg-secondary"].map((bg, i) => (
            <div key={bg}>
              <div className={`aspect-square rounded-lg ${bg}`} />
              <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-border" />
              <p className="mt-1 text-[10px] font-semibold">${[49, 79, 35][i]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="w-36 rounded-[1.75rem] border-4 border-navy bg-card p-2.5 shadow-float">
      <div className="mx-auto h-1 w-10 rounded-full bg-navy/20" />
      <p className="mt-3 text-[10px] text-muted-foreground">Today</p>
      <p className="font-display text-sm font-bold">3 new orders</p>
      <div className="mt-2 space-y-1.5">
        {["Order #1042", "Order #1041", "Order #1040"].map((o) => (
          <div key={o} className="flex items-center justify-between rounded-lg bg-surface px-2 py-1.5">
            <span className="text-[10px] font-medium">{o}</span>
            <span className="size-1.5 rounded-full bg-teal" />
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1 rounded-lg bg-primary px-2 py-1.5 text-[10px] font-semibold text-primary-foreground">
        <Star className="size-3" /> 4.9 app rating
      </div>
    </div>
  );
}

export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl pb-16 pr-6 sm:pr-10">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-br from-primary-soft via-background to-teal-soft" />
      <Storefront />
      <div className="absolute -bottom-2 right-0 w-64 sm:w-72">
        <Dashboard />
      </div>
      <div className="absolute -left-4 bottom-0 hidden sm:block">
        <Phone />
      </div>
    </div>
  );
}
