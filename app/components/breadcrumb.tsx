import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";


interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}


export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full border-b border-gray-200"
      style={{ backgroundColor: "#F6F6F6" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-center gap-2 text-sm text-gray-500">

        
        <Link
          href="/"
          className="flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Home"
        >
          <Home className="w-4 h-4" />
        </Link>

      
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-2">
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-gray-800 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-700 font-medium">{item.label}</span>
            )}
          </span>
        ))}

      </div>
    </nav>
  );
}

