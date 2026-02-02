import {
  Header,
  HeroSection,
  ProblemSection,
  CorePrinciplesSection,
  HowItWorksSection,
  MVPFeaturesSection,
  CTASection,
  Footer,
} from "@/components/landing";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <CorePrinciplesSection />
        <HowItWorksSection />
        <MVPFeaturesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
