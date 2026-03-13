"use client";

import { DashboardVisual, Hero, Navbar, HowItWorks, IntegrationsSection, PricingSection, TestimonialsSection, FAQSection, FooterSection, StartupSection } from './components';



export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <DashboardVisual />

      <IntegrationsSection />

      <HowItWorks />
      <StartupSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
     

      <FooterSection />
    </div>
  );
}

