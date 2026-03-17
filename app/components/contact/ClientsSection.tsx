"use client";

import React from "react";
import { LayoutDashboard, Zap, RefreshCw, LayoutGrid, Diamond } from "lucide-react";

interface Brand {
  name: string;
  icon: React.ReactNode;
  color: string;
}

const brands: Brand[] = [
  { name: "Powersurge", icon: <LayoutDashboard className="w-6 h-6" />, color: "#7C3AED" },
  { name: "Warpspeed", icon: <Zap className="w-6 h-6" />, color: "#D97706" },
  { name: "EasyTax", icon: <RefreshCw className="w-6 h-6" />, color: "#7C3AED" },
  { name: "OdeaoLabs", icon: <LayoutGrid className="w-6 h-6" />, color: "#2563EB" },
  { name: "Mastermail", icon: <Diamond className="w-6 h-6" />, color: "#2563EB" },
];

const BrandItem: React.FC<{ brand: Brand }> = ({ brand }) => (
  <div className="flex items-center gap-2.5 px-10 flex-shrink-0">
    <span style={{ color: brand.color }}>{brand.icon}</span>
    <span className="text-gray-900 font-bold text-lg whitespace-nowrap">{brand.name}</span>
  </div>
);

const ClientsSection: React.FC = () => {
  const repeated = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="bg-white py-10 md:py-12 overflow-hidden">
      <p className="text-center text-gray-500 font-semibold text-lg md:text-xl mb-8 tracking-tight">
        Trusted by well-known brands.
      </p>

      <div className="relative">
        <div
          className="flex"
          style={{
            animation: "marquee 20s linear infinite",
            width: "max-content",
          }}
        >
          {repeated.map((brand, i) => (
            <BrandItem key={i} brand={brand} />
          ))}
        </div>

        <div
          className="absolute inset-y-0 left-0 w-32 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to right, white 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-32 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to left, white 0%, transparent 100%)",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-25%);
          }
        }
      `}</style>
    </section>
  );
};

export default ClientsSection;