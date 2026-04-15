"use client";

import { Navbar, FooterSection, DashboardVisual } from "../components";
// import { NewsletterSection } from "../components/about";
import EmpowerBusinessDaily from "../components/features/EmpowerBusinessDaily";
import FeatHero from "../components/features/feat-hero";
import FeatTestimonial from "../components/features/feat-testimonial";
import OurClients from "../components/features/our-clients";
import PowerfulIntegrationSolution from "../components/features/PowerfulIntegrationSolution";
import UnlockingGrowthPotential from "../components/features/UnlockingGrowthPotential";

export default function FeaturesPage() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <FeatHero />
            <DashboardVisual
                imageSrc="/images/hero-four.png"
                imageAlt="Dashboard Image"
            />
            <OurClients />
            <UnlockingGrowthPotential />
            <FeatTestimonial />
            <PowerfulIntegrationSolution />

            <EmpowerBusinessDaily />
            {/* <NewsletterSection /> */}


            <FooterSection />
        </div>
    );
}
