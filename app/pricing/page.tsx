"use client";

import { Navbar, FooterSection } from "../components";
import PricingPageMain from "../components/pricing/pricing-page";
import PricingFeature from "../components/pricing/PricingFeature";
import ClientsReview from "../components/pricing/ClientsReview";
import FAQPricingSection from "../components/pricing/FAQPricingSection";
import { NewsletterSection } from "../components/about";

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <PricingPageMain />
            <PricingFeature />
            <ClientsReview />
            <FAQPricingSection />
                        <NewsletterSection />
            
            <FooterSection />
        </div>
    );
}
