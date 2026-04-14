import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Webbotly",
  description: "Create chatbot in minutes using webbotly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${interTight.variable} antialiased`}
      >
        {/* quick script to prevent flash by adding dark class early */}
        <script
          dangerouslySetInnerHTML={{
            __html: `;(function(){
  try {
    const t = localStorage.getItem('theme');
    if (
      t === 'dark' ||
      (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();`,
          }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
