"use client";

import { Navbar, FooterSection } from "../components";
import { AboutHero, CoreValues, DiscoverSection, GetInTouchSection } from "../components/about";





export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <AboutHero />
            <CoreValues />
            <DiscoverSection />
            <GetInTouchSection />
            {/* <NewsletterSection /> */}
            <FooterSection />
        </div>
    );
}
