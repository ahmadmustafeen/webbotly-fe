import Link from "next/link";
import { Zap, Star } from "lucide-react";

interface FooterColumn {
  links: { label: string; href: string }[];
}

const footerColumns: FooterColumn[] = [
  {
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Features", href: "/features" },
      { label: "Integrations", href: "/#integrations" },
      { label: "Career", href: "#" },
      { label: "Contact", href: "/contact" },
      { label: "Contact v2", href: "#" },
    ],
  },
  {
    links: [
      { label: "Shop", href: "#" },
      { label: "About us", href: "/about" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "News", href: "#" },
      { label: "Media kit", href: "#" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    links: [
      { label: "Sign In", href: "/sign-in" },
      { label: "Sign in v2", href: "#" },
      { label: "Sign up", href: "/sign-up" },
      { label: "Sign up v2", href: "#" },
      { label: "Reset password", href: "/forgot-password" },
      { label: "Reset password v2", href: "#" },
    ],
  },
  {
    links: [
      { label: "Blog", href: "#" },
      { label: "Blog detail", href: "#" },
      { label: "Faq", href: "/contact" },
      { label: "404", href: "#" },
      { label: "Coming Soon", href: "#" },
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
              <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                <Zap size={20} className="text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Fixora</span>
            </div>


            <p className="text-lg text-gray-500 leading-relaxed whitespace-nowrap">
              Build amazing Software Website that create more<br />happy in the world.
            </p>


            <div className="inline-flex flex-col items-center border border-gray-200 rounded-xl px-5 py-4 w-fit gap-1.5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-800 text-center leading-tight">
                Best Software Tool
              </span>
              <span className="text-xs text-gray-500">2,000+ reviews</span>
            </div>
          </div>


          <div className="w-full lg:w-[60%] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {footerColumns.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-lg font-semibold text-gray-900 hover:text-[#2563eb] transition-colors duration-150"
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
            Fixora © 2025, All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}