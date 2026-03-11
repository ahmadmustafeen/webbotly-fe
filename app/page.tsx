"use client";

import { DashboardVisual, Hero,  Navbar, HowItWorks, IntegrationsSection, PricingSection, TestimonialsSection, FAQSection, FooterSection } from './components';
import HeroSection from './components/StartuipSection';


export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <DashboardVisual />
      
            <IntegrationsSection/>

      <HowItWorks />
      <HeroSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}
