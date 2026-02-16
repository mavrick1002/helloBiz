import Hero from "@/components/Hero";
import StatsCards from "@/components/StatsCards";
import LogoStrip from "@/components/LogoStrip";
import CustomerReviews from "@/components/CustomerReviews";
import FeatureAccordion from "@/components/FeatureAccordion";
import FeatureGrid from "@/components/FeatureGrid";
import HighlightSection from "@/components/HighlightSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";

export default function Page() {
  return (
    <>
      <Hero />
      <StatsCards />
      <LogoStrip />
      <CustomerReviews />
      <FeatureAccordion />
      <FeatureGrid />
      <HighlightSection />
      <PricingSection />
      <CTASection />
    </>
  );
}
