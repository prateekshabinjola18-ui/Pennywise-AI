import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { SpendCalculator } from "@/components/landing/spend-calculator";

export default function LandingPage() {
  return (
    <div className="text-ink">
      <SiteHeader />
      <main>
        <Hero />
        <DashboardPreview />
        <Features />
        <SpendCalculator />
        <HowItWorks />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
