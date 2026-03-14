import { Navbar } from "@/app/components/Navbar";
import { FooterSection } from "@/app/components/FooterSection";
import TermsOfUsePage from "@/app/components/term-of-use";

export default function Page() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <TermsOfUsePage />
            <FooterSection />
        </div>
    );
}
