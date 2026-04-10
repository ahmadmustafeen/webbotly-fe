import Link from "next/link";
import { Zap, Star } from "lucide-react";
import Image from "next/image";

interface FooterColumn {
  links: { label: string; href: string }[];
}

const footerColumns: FooterColumn[] = [
  {
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    links: [
      { label: "About us", href: "/about" },
      // { label: "Contact", href: "/contact" },
    ],
  },
  {
    links: [
      { label: "Sign In", href: "/sign-in" },
      { label: "Sign up", href: "/sign-up" },
    ],
  },
  {
    links: [
      // { label: "Faq", href: "/faq" },
      { label: "Terms of service", href: "/terms-of-use" },
      { label: "Privacy policy", href: "/privacy-policy" },
    ],
  },
];

export function FooterSection() {
  return (
    <footer className="w-full bg-white">

      <div className="w-full px-6 sm:px-10 lg:px-16 py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0">


          <div className="w-full lg:w-[40%] flex flex-col gap-6">

            <div className="flex items-center gap-2.5">
              <Image src={"/images/src/logo-with-title.png"} alt="webbotly" width={200} height={100} />
            </div>


            <p className="text-lg text-gray-500 leading-relaxed whitespace-nowrap">
              Turn your website into a smart assistant.
            </p>
          </div>


          <div className="w-full lg:w-[60%] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {footerColumns.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-lg font-semibold text-gray-900 hover:text-[#0754ff] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>

        </div>
      </div>



      <div className="bg-[#daeef8] border-t border-blue-100">
        <div className="w-full px-6 sm:px-10 lg:px-16 py-5 flex items-center justify-center">
          <p className="text-base text-gray-600 text-center">
            Webbotly © 2026, All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}