import { Navbar } from "@/app/components/Navbar";
import { FooterSection } from "@/app/components/FooterSection";
import PrivacyPolicyPage from "@/app/components/privacy-policy";

export default function Page() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <PrivacyPolicyPage />
            <FooterSection />
        </div>
    );
}
