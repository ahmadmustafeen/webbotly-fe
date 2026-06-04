import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";
import Script from "next/script";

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


      <Script id="webbotly-chat" strategy="afterInteractive">
        {`
    (function() {
      var iframe = document.createElement('iframe');
      iframe.src = "https://chat.webbotly.com?chatbotId=69de6759aea3b7bae68ba76f";
      iframe.style.position = 'fixed';
      iframe.style.bottom = '0';
      iframe.style.right = '0';
      iframe.style.width = '350px';
      iframe.style.height = '150px';
      iframe.style.border = 'none';
      iframe.style.zIndex = '999999';
      iframe.style.transition = 'all 0.3s ease';
      iframe.id = 'webbotly-chat-iframe';

      document.body.appendChild(iframe);

      window.addEventListener('message', function(e) {
        if (e.data && e.data.type === 'webbotly-chat') {
          if (e.data.isOpen) {
            iframe.style.width = '424px';
            iframe.style.height = '482px';
          } else {
            iframe.style.width = '350px';
            iframe.style.height = '150px';
          }
        }
      });
    })();
  `}
      </Script>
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
