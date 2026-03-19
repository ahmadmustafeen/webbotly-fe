"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

const PricingFeature: React.FC = () => (
  <section className="bg-white px-6 md:px-16 py-10">
    <div className="max-w-[1300px] mx-auto">
      <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden border border-gray-100 shadow-sm min-h-[420px]">
        <div className="w-full md:w-1/2 min-h-[320px] md:min-h-full overflow-hidden flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=85"
            alt="Team discussion"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="flex-1 bg-blue-50 flex flex-col justify-center px-12 py-14 gap-6">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 mb-2">
            Not sure which plan to go with ?
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our team of seasoned professionals brings a wealth of knowledge and
            experience across various industries.
          </p>
          <div>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition">
              Talk to an expert
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default PricingFeature;