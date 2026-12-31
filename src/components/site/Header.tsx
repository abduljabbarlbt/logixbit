import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import logo from "@/assets/logixbit-logo.png.asset.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PRODUCTS, SERVICES } from "@/lib/site-data";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground";

export function Logo({ className = "h-11" }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Logixbit Tech"
      width={808}
      height={316}
      className={`${className} w-auto`}
    />
  );
}

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={`${linkClass} inline-flex cursor-pointer items-center gap-1`}>
        Services
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={12} className="w-[26rem] rounded-xl p-2 shadow-float">
        <ul>
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                onClick={close}
                className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-accent"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <s.icon className="size-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{s.navTitle}</span>
                  <span className="block text-xs text-muted-foreground">{s.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/services"
          onClick={close}
          className="mt-1 flex items-center justify-between rounded-lg bg-surface px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
        >
          View All Services & Startup Packages
          <ArrowRight className="size-4" />
        </Link>
      </PopoverContent>
    </Popover>
  );
}

function ProductsMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={`${linkClass} inline-flex cursor-pointer items-center gap-1`}>
        Products
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </PopoverTrigger>
      <PopoverContent align="center" sideOffset={12} className="w-[38rem] rounded-xl p-2 shadow-float">
        <ul className="grid grid-cols-2 gap-1">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <Link
                to="/products/$slug"
                params={{ slug: p.slug }}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-accent"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal">
                  <p.icon className="size-4.5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const item = "block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent";
  const sub = "block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground";
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm overflow-y-auto p-5">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo className="h-8" />
        <nav className="mt-6 flex flex-col">
          <Link to="/" onClick={close} className={item}>
            Home
          </Link>
          <Accordion type="multiple">
            <AccordionItem value="services" className="border-none">
              <AccordionTrigger className="px-3 py-3 text-base font-medium hover:no-underline">
                Services
              </AccordionTrigger>
              <AccordionContent className="pb-2 pl-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    onClick={close}
                    className={sub}
                  >
                    {s.navTitle}
                  </Link>
                ))}
                <Link to="/services" onClick={close} className={`${sub} font-semibold text-primary`}>
                  View All Services & Startup Packages →
                </Link>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="products" className="border-none">
              <AccordionTrigger className="px-3 py-3 text-base font-medium hover:no-underline">
                Products
              </AccordionTrigger>
              <AccordionContent className="pb-2 pl-2">
                {PRODUCTS.map((p) => (
                  <Link
                    key={p.slug}
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    onClick={close}
                    className={sub}
                  >
                    {p.title}
                  </Link>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Link to="/portfolio" onClick={close} className={item}>
            Portfolio
          </Link>
          <Link to="/" hash="process" onClick={close} className={item}>
            Process
          </Link>
          <Link to="/about" onClick={close} className={item}>
            About Us
          </Link>
          <Link to="/" hash="contact" onClick={close} className={item}>
            Contact
          </Link>
        </nav>
        <Button asChild size="lg" className="mt-6 h-12 w-full text-base">
          <Link to="/" hash="contact" onClick={close}>
            Get Your Free Quote
          </Link>
        </Button>
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Logixbit home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Link to="/" className={linkClass}>
            Home
          </Link>
          <ServicesMenu />
          <ProductsMenu />
          <Link to="/portfolio" className={linkClass}>
            Portfolio
          </Link>
          <Link to="/" hash="process" className={linkClass}>
            Process
          </Link>
          <Link to="/about" className={linkClass}>
            About Us
          </Link>
          <Link to="/" hash="contact" className={linkClass}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden h-10 px-5 sm:inline-flex">
            <Link to="/" hash="contact">
              Get Your Free Quote
            </Link>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
