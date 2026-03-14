"use client";

import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

interface ContactItem {
  icon: React.ReactNode;
  label: string;
  description: string;
  value: string;
  href: string;
  multiLine?: boolean;
}

const contacts: ContactItem[] = [
  {
    icon: <Mail className="w-5 h-5 text-white" />,
    label: "Email",
    description: "Our friendly team is here to help.",
    value: "hi@fixora.com",
    href: "mailto:hi@fixora.com",
  },
  {
    icon: <MapPin className="w-5 h-5 text-white" />,
    label: "Office",
    description: "Come say hello at our office HQ.",
    value: "100 Smith Street\nCollingwood VIC 3066 AU",
    href: "#",
    multiLine: true,
  },
  {
    icon: <Phone className="w-5 h-5 text-white" />,
    label: "Phone",
    description: "Mon-Fri from 8am to 5pm.",
    value: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
];

export default function GetInTouchSection() {
  return (
    <section className="bg-[#f0f4ff] px-6 sm:px-10 py-14 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Get in touch
        </h2>
        <p className="text-gray-500 text-sm sm:text-base md:text-lg mb-14 sm:mb-16">
          Our friendly team is always here to chat.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 md:gap-12">
          {contacts.map((item, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 bg-blue-600 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <p className="text-lg sm:text-xl font-bold text-gray-900">{item.label}</p>
              <p className="text-base sm:text-lg text-gray-500">{item.description}</p>
              <a
                href={item.href}
                className="text-base sm:text-lg font-semibold text-blue-600 hover:text-blue-800 transition-colors whitespace-pre-line"
              >
                {item.value}
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}