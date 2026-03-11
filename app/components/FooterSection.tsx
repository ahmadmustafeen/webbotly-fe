import { Zap, Star } from "lucide-react";

interface FooterColumn {
  links: string[];
}

const footerColumns: FooterColumn[] = [
  {
    links: [
      "About",
      "Pricing",
      "Features",
      "Integrations",
      "Career",
      "Contact",
      "Contact v2",
    ],
  },
  {
    links: [
      "Shop",
      "About us",
      "Careers",
      "Press",
      "News",
      "Media kit",
      "Contact",
    ],
  },
  {
    links: [
      "Sign",
      "Sign in v2",
      "Sign up",
      "Sign up v2",
      "Reset password",
      "Reset password v2",
    ],
  },
  {
    links: [
      "Blog",
      "Blog detail",
      "Faq",
      "404",
      "Coming Soon",
      "Terms of service",
      "Privacy policy",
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
                  <a
                    key={link}
                    href="#"
                    className="text-lg font-semibold text-gray-900 hover:text-[#2563eb] transition-colors duration-150"
                  >
                    {link}
                  </a>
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