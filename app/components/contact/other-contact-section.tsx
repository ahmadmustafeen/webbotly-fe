"use client";

import React from "react";

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <circle cx="9" cy="10" r="1" fill="#2563eb" />
    <circle cx="12" cy="10" r="1" fill="#2563eb" />
    <circle cx="15" cy="10" r="1" fill="#2563eb" />
  </svg>
);

const ReportIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="9" y1="7" x2="15" y2="7" />
    <line x1="9" y1="11" x2="15" y2="11" />
    <line x1="9" y1="15" x2="13" y2="15" />
  </svg>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

interface ContactCardItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  linkText: string;
  href: string;
}

const cards: ContactCardItem[] = [
  {
    icon: <MapPinIcon />,
    title: "Visit us",
    description: "Don Valley, Toronto, CA",
    linkText: "View on maps",
    href: "#",
  },
  {
    icon: <ChatIcon />,
    title: "Via chat",
    description: "Get instant answers.",
    linkText: "Let's chat",
    href: "#",
  },
  {
    icon: <ReportIcon />,
    title: "Report Issue",
    description: "Get priority support.",
    linkText: "Send report",
    href: "#",
  },
  {
    icon: <GlobeIcon />,
    title: "Our community",
    description: "Connect with users.",
    linkText: "Join us now",
    href: "#",
  },
];

const ReachCard: React.FC<ContactCardItem> = ({ icon, title, description, linkText, href }) => (
  <div className="flex-1 bg-gray-100 rounded-2xl flex flex-col items-center justify-center text-center px-8 py-12 gap-4 transition-transform duration-300 hover:-translate-y-3 cursor-pointer">
    <div className="mb-2">{icon}</div>
    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
    <p className="text-gray-500 text-base">{description}</p>
    <a href={href} className="text-blue-600 font-semibold text-base flex items-center gap-1 hover:underline">
      {linkText} <span>→</span>
    </a>
  </div>
);

const OtherWaysToReach: React.FC = () => (
  <section className="bg-white px-6 md:px-16 py-16">
    <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 text-center mb-12">
      Other ways to reach us
    </h2>
    <div className="flex flex-col sm:flex-row gap-5 max-w-[1200px] mx-auto">
      {cards.map((card) => (
        <ReachCard key={card.title} {...card} />
      ))}
    </div>
  </section>
);

export default OtherWaysToReach;