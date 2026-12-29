import { createFileRoute, Link } from "@tanstack/react-router";

import { CaseStudyGrid } from "@/components/site/CaseStudies";
import { container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_CATEGORIES, type PortfolioCategory } from "@/lib/site-data";

const TITLE = "Portfolio & Case Studies | Logixbit";
const DESCRIPTION =
  "Real-world websites, mobile apps, POS systems and custom software built by Logixbit across retail, healthcare, real estate and SaaS.";

export const Route = createFileRoute("/portfolio")({
  validateSearch: (search: Record<string, unknown>): { category?: PortfolioCategory } => {
    const raw = search["category"];
    const match = PORTFOLIO_CATEGORIES.find((c) => c === raw);
    return match && match !== "All Projects" ? { category: match } : {};
  },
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
  component: PortfolioPage,
});

function PortfolioPage() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <section className="bg-surface py-16 sm:py-20">
        <div className={`${container} mx-auto max-w-3xl text-center`}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Our Portfolio | Logixbit Case Studies
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-balance sm:text-5xl">
            Web Design, Custom Software & ERP Projects That Moved the Needle
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Explore real-world websites, mobile apps, POS systems, and custom software built by
            Logixbit to help startups and businesses grow.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className={container}>
          <CaseStudyGrid
            showLinks={false}
            category={category ?? "All Projects"}
            onCategoryChange={(c) =>
              navigate({
                to: ".",
                search: c === "All Projects" ? {} : { category: c },
                resetScroll: false,
              })
            }
          />
          <div className="mt-14 text-center">
            <Button asChild className="h-12 px-6 text-base">
              <Link to="/" hash="contact">
                Start Your Project
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
