'use client';

import React from 'react';
import { Grid3X3, Zap } from 'lucide-react';
import Image from 'next/image';

export default function UnlockingGrowthPotential(): React.ReactElement {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12 lg:mb-16">

          <div>
            <div className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
              Main Features
            </div>

            <h1 className="text-5xl md:text-6xl font-semibold tracking-tighter text-gray-900 mb-4 sm:mb-6">
              Unlocking your growth potential features
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed">
              Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
            </p>
          </div>

          <div className="space-y-2 sm:space-y-2 lg:space-y-2 mt-8 sm:mt-10 lg:mt-16">
            <div className="flex gap-4 sm:gap-5">
              <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-lg bg-blue-500 text-white flex-shrink-0">
                <Grid3X3 className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-semibold text-base sm:text-lg lg:text-xl">Share team inboxes</h3>
                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.</p>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-5">
              <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-lg bg-blue-500 text-white flex-shrink-0">
                <Zap className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-semibold text-base sm:text-lg lg:text-xl">Deliver instant answers</h3>
                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">An all-in-one customer service platform that helps you balance everything your customers need to be happy.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="w-full mx-auto py-10">
            <Image
              src="/images/page-features.jpg"
              alt="Growth Potential Image"
              className="rounded-xl"
              height={2400}
              width={2400}
            />
          </div>
        </div>
      </div>
    </div>
  );
}