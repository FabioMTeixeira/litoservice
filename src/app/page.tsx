import { CoastalMethod } from "@/components/coastal-method";
import { CoverageFaq } from "@/components/coverage-faq";
import { CtaFooter } from "@/components/cta-footer";
import { HeroBento } from "@/components/hero-bento";
import { ReviewsMasonry } from "@/components/reviews-masonry";
import { ServicesShowcase } from "@/components/services-showcase";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroBento />
        <ServicesShowcase />
        <CoastalMethod />
        <ReviewsMasonry />
        <CoverageFaq />
      </main>
      <CtaFooter />
    </div>
  );
}
