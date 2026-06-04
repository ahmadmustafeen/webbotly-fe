"use client";

import { useEffect, useState } from "react";
import {
  DashboardVisual, Hero, Navbar, HowItWorks, IntegrationsSection, PricingSection,
  FAQSection, FooterSection, StartupSection
} from './components';



export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "webbotly-chat") {
        setIsOpen(event.data.isOpen);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <DashboardVisual
        imageSrc="/images/dashboard.png"
        imageAlt="Dashboard Image"
      />

      <IntegrationsSection />

      <HowItWorks />
      <StartupSection />
      <PricingSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}

