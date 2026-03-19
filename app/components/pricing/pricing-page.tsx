"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Plan {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  icon: React.ReactNode;
  features: string[];
}

const BoltIcon = () => (
  <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
    <path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z" />
  </svg>
);

const LayersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-6 h-6">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-6 h-6">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 flex-shrink-0">
    <circle cx="12" cy="12" r="10" fill="#2563eb" />
    <path d="M8 12.5l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const plans: Plan[] = [
  {
    name: "Basic plan",
    monthlyPrice: 19,
    yearlyPrice: 15,
    icon: <BoltIcon />,
    features: [
      "Access to all basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20 GB individual data each user",
      "Basic chat and email support",
    ],
  },
  {
    name: "Business plan",
    monthlyPrice: 49,
    yearlyPrice: 39,
    icon: <LayersIcon />,
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40GB individual data each user",
      "Priority chat and email support",
    ],
  },
  {
    name: "Entreprise plan",
    monthlyPrice: 89,
    yearlyPrice: 71,
    icon: <SettingsIcon />,
    features: [
      "Advanced custom fields",
      "Audit log and data history",
      "Unlimited individual users",
      "Unlimited individual data",
      "Personalized + priority service",
    ],
  },
];

const PricingCard: React.FC<{ plan: Plan; isYearly: boolean }> = ({ plan, isYearly }) => {
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-8 flex flex-col flex-1">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
          {plan.icon}
        </div>
        <span className="text-xl font-bold text-gray-900">{plan.name}</span>
      </div>

      <div className="flex items-end gap-1 mb-7">
        <span className="text-5xl font-bold text-gray-900">${price}</span>
        <span className="text-gray-500 text-xl mb-2">/Month</span>
      </div>

      <ul className="flex flex-col gap-4 flex-1 mb-7">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-gray-900 text-base">
            <CheckIcon />
            {f}
          </li>
        ))}
      </ul>

      <div className="border-t border-gray-200 -mx-8 px-8 pt-6 pb-0 mt-2" style={{ backgroundColor: "#F9F9FA" }}>
        <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-base font-semibold rounded-xl transition">
          Get started
        </button>
      </div>
    </div>
  );
};

const PricingPage: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="min-h-screen bg-blue-50 px-3 md:px-10 py-14">
      <div className="text-center mb-10">
        <p className="text-gray-500 text-lg md:text-xl mb-2">Find the ideal plan</p>
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tighter text-gray-900 mb-4">
          Pick your perfect package
        </h1>
        <div className="flex items-center justify-center gap-2 text-gray-500 text-lg md:text-xl flex-wrap">
          <span>Free 14-day trial for all plans</span>
          <span className="text-gray-400">·</span>
          <span>No credit card required</span>
          <span className="text-gray-400">·</span>
          <span>Cancel anytime</span>
        </div>
      </div>

      <div className="flex justify-end max-w-[1200px] mx-auto mb-6 pr-1">
        <div className="relative">
          <div className="absolute -top-8 -right-2 flex items-center gap-1">
            <Image src="/arrow-icon.svg" alt="arrow" width={28} height={18} />
            <span className="text-sm bg-blue-600 text-white px-2.5 py-0.5 rounded-full font-semibold">Save 20%</span>
          </div>
          <div className="flex items-center bg-white rounded-xl border border-gray-200 p-1.5 shadow-sm">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-7 py-2.5 rounded-lg text-base font-semibold transition ${!isYearly ? "bg-blue-600 text-white shadow" : "text-gray-500 hover:text-gray-700"
                }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-7 py-2.5 rounded-lg text-base font-semibold transition ${isYearly ? "bg-blue-600 text-white shadow" : "text-gray-500 hover:text-gray-700"
                }`}
            >
              Yearly billing
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-10">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} isYearly={isYearly} />
        ))}
      </div>
    </main>
  );
};

export default PricingPage;