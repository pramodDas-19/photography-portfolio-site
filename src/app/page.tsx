import { Suspense } from "react";
import { connection } from "next/server";
import { getSignedPortfolioData } from "@/lib/portfolio-loader";
import { PortfolioExperience } from "@/components/PortfolioExperience";

async function DynamicPortfolio() {
  await connection();
  const data = getSignedPortfolioData();

  return (
    <PortfolioExperience
      heroSlides={data.heroSlides}
      aboutPortraitSrc={data.aboutPortraitSrc}
      portfolioItems={data.portfolioItems}
      services={data.services}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-charcoal text-ivory">
          <div className="text-center">
            <p className="font-serif text-2xl tracking-[0.24em] text-ivory">
              AARAV MEHRA
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-gold">
              Curating Exhibition...
            </p>
          </div>
        </div>
      }
    >
      <DynamicPortfolio />
    </Suspense>
  );
}
