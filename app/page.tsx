"use client";

import { DashboardVisual, Hero, Navbar, HowItWorks, IntegrationsSection, PricingSection, TestimonialsSection, FAQSection, FooterSection, StartupSection } from './components';



export default function Home() {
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
      <TestimonialsSection />
      <FAQSection />

      <iframe
        src="https://chat.webbotly.com?chatbotId=69de5c3e931ee50b7e532ab9"
        style={{
          position: 'fixed',
          bottom: 0,
          right: 0,
          width: '400px',
          height: '600px',
          border: 'none',
          zIndex: '9999',
        }}
      ></iframe>

      <FooterSection />
    </div>
  );
}

