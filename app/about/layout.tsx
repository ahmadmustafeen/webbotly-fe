import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Webbotly",
    description: "Learn more about Webbotly and our team.",
};

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
