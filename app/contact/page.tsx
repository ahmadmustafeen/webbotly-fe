"use client";

import { Navbar, FooterSection } from "../components";
import ContactMain from "../components/contact/contact-page";
import OtherWaysToReach from "../components/contact/other-contact-section";
import ClientsSection from "../components/contact/ClientsSection";
import FAQSection from "../components/contact/FAQSection";
import ArticlesSection from "../components/contact/ArticlesSection";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <ContactMain />
            <OtherWaysToReach />
            <ClientsSection />
            <FAQSection />
            <ArticlesSection />
            <FooterSection />
        </div>
    );
}
