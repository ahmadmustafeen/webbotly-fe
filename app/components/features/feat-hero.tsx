"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";

const HeroDecorations: React.FC = () => (
  <>
    <div className="absolute left-1 sm:left-2 md:left-4 lg:left-8 top-[15%] xs:top-[18%] sm:top-[20%] md:top-[22%] lg:top-[25%] xl:top-[28%] -translate-y-1/2 opacity-90 pointer-events-none hidden sm:block ml-4 sm:ml-8 md:ml-16 lg:ml-24">
      <Image src="/svg/rocket.svg" alt="" width={80} height={100} className="w-10 h-14 xs:w-12 xs:h-16 sm:w-14 sm:h-18 md:w-16 md:h-20 lg:w-20 lg:h-24 scale-x-[-1]" />
    </div>

    <div className="absolute right-1 sm:right-2 md:right-4 lg:right-8 top-[15%] xs:top-[18%] sm:top-[20%] md:top-[22%] lg:top-[25%] xl:top-[28%] -translate-y-1/2 opacity-90 pointer-events-none hidden sm:block mr-4 sm:mr-8 md:mr-16 lg:mr-24">
      <Image src="/images/circle.png" alt="" width={100} height={100} className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20" />
    </div>

    <div className="absolute left-0 xs:left-[1%] sm:left-[2%] md:left-[3%] lg:left-[4%] xl:left-[5%] bottom-[5%] xs:bottom-[7%] sm:bottom-[9%] md:bottom-[12%] lg:bottom-[18%] xl:bottom-[22%] pointer-events-none hidden sm:block pl-4 xs:pl-8 sm:pl-12 md:pl-20 lg:pl-40 xl:pl-60">
      <Image src="/svg/star.svg" alt="" width={120} height={120} className="w-6 h-6 xs:w-8 xs:h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14" />
    </div>

    <div className="absolute right-0 xs:right-[1%] sm:right-[2%] md:right-[3%] lg:right-[4%] xl:right-[5%] bottom-[3%] xs:bottom-[5%] sm:bottom-[7%] md:bottom-[10%] lg:bottom-[16%] xl:bottom-[20%] pointer-events-none hidden sm:block pr-4 xs:pr-8 sm:pr-12 md:pr-20 lg:pr-40 xl:pr-60">
      <Image src="/svg/star.svg" alt="" width={120} height={120} className="w-6 h-6 xs:w-8 xs:h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14" />
    </div>
  </>
);

const AvatarStack: React.FC = () => (
  <div className="flex items-center gap-2 sm:gap-3">
    <div className="flex -space-x-2 sm:-space-x-3">
      {[1, 2, 3].map((i) => (
        <img
          key={i}
          src={`/profile${i}.png`}
          alt={`Customer ${i}`}
          className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover"
        />
      ))}
      <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] xs:text-xs font-bold text-gray-600">
        +2M
      </div>
    </div>
    <span className="text-gray-600 text-xs xs:text-sm sm:text-base font-medium">Happy customers</span>
  </div>
);

const RatingBadge: React.FC = () => (
  <div className="flex items-center gap-1 sm:gap-2">
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <span className="text-gray-800 font-semibold text-xs xs:text-sm sm:text-base">4.8 (rating)</span>
  </div>
);

const FeatHero: React.FC = () => (
  <section className="relative bg-white min-h-[90vh] xs:min-h-[88vh] flex flex-col items-center justify-center px-3 xs:px-4 sm:px-6 py-10 xs:py-12 sm:py-16 md:py-20 overflow-hidden">
    <HeroDecorations />

    <div className="relative z-10 flex flex-col items-center text-center max-w-[90%] xs:max-w-[95%] sm:max-w-3xl md:max-w-4xl mx-auto gap-3 xs:gap-4 sm:gap-5 md:gap-6">
    
      <h1 className="text-[80px] font-semibold tracking-tighter leading-24 text-gray-900 leading-tighter xs: lg:text-[80px] xl:text-[80px] 2xl:text-[80px]">
        <span className="sm:whitespace-nowrap">Tailored scalability for your</span><br />
        <span className="sm:whitespace-nowrap"><span className="text-blue-600">growing</span> needs.</span>
      </h1>

      <p className="text-gray-900 leading-relaxed text-center max-w-[90%] xs:max-w-[95%] sm:max-w-[600px] md:max-w-[680px]
        text-lg           
        xs:text-lg       
        sm:text-xl        
        md:text-2xl        
        lg:text-2xl       
      ">
        Setting new standards and delivering exceptional user experiences redefining industry standards.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 xs:gap-3 sm:gap-4 w-full mt-1 xs:mt-2">
        <button className="flex items-center justify-center gap-1 xs:gap-2 px-4 xs:px-6 py-3 xs:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition
          text-base xs:text-lg sm:text-lg md:text-xl
          w-full sm:w-auto
        ">
          Get Started
          <span className="text-lg xs:text-xl sm:text-xl md:text-2xl">→</span>
        </button>
        <button className="flex items-center justify-center gap-1 xs:gap-2 px-4 xs:px-6 py-3 xs:py-4 border border-gray-300 hover:border-gray-400 text-gray-800 font-semibold rounded-xl transition bg-white
          text-base xs:text-lg sm:text-lg md:text-xl
          w-full sm:w-auto
        ">
          Get a demo
          <span className="text-lg xs:text-xl sm:text-xl md:text-2xl">→</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 xs:gap-4 sm:gap-5 md:gap-6 mt-1 xs:mt-2">
        <AvatarStack />
        {/* <RatingBadge /> */}
      </div>
    </div>
  </section>
);

export default FeatHero;