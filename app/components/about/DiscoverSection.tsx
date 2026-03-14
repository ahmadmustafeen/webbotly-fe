"use client";

import React from "react";

export default function DiscoverSection() {
  return (
    <section className="bg-white py-10 sm:py-14 md:py-20">

      <div className="px-6 sm:px-10 max-w-none">

        <h2 className="text-6xl sm:text-4xl md:text-5xl font-semibold pb-10 text-gray-900 tracking-tighter">
          Discover
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 md:gap-14 mb-8 sm:mb-10 md:mb-12">

          <div>
            <h3 className="text-lg sm:text-md md:text-2xl font-bold text-black mb-2 sm:mb-3">
              Mission
            </h3>
            <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed">
              At our core, our mission is to empower businesses of all sizes to
              thrive in the digital age. We provide cutting-edge, innovative,
              and user-friendly software solutions. Our goal is to drive
              growth, enhance efficiency, and unlock new opportunities.
            </p>
          </div>

          <div>
            <h3 className="text-lg sm:text-md md:text-2xl font-bold text-black mb-2 sm:mb-3">
              Vision
            </h3>
            <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed">
              Our vision is to revolutionize the way businesses operate by
              harnessing the power of technology to drive efficiency,
              collaboration, and growth. We envision a future where every
              organization, regardless of size or industry.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-10">
        <div className="w-full h-[260px] sm:h-[400px] md:h-[520px] lg:h-[620px] rounded-2xl overflow-hidden bg-gray-100">
          <img
            src="/images/about-page.jpg"
            alt="Fixora team at work"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

    </section>
  );
}