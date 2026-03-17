'use client';

import React from 'react';
import Image from 'next/image';

interface CardProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
}

const IntegrationCard: React.FC<CardProps> = ({ title, imageSrc, imageAlt }) => (
  <div className="h-80 sm:h-96 lg:h-[450px] w-full max-w-sm">
    <h3 className="text-gray-900 font-semibold mb-4 sm:mb-6 text-base sm:text-lg">
      {title}
    </h3>
    <div className="flex items-center justify-center h-64 sm:h-72 lg:h-80">
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={600}
        height={450}
        className="w-full h-full object-cover rounded-lg sm:rounded-xl"
      />
    </div>
  </div>
);

export default function PowerfulIntegrationSolution(): React.ReactElement {
  const cards = [
    {

      imageSrc: "/images/progress-01.png",
      imageAlt: "Performance chart showing weekly metrics"
    },
    {

      imageSrc: "/images/progress-02.png",
      imageAlt: "Annual report dashboard visualization"
    },
    {

      imageSrc: "/images/progress-03.png",
      imageAlt: "Analytics dashboard with charts and graphs"
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-white via-slate-50 to-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto mb-12 sm:mb-16">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter text-center text-gray-900 mb-4">
          Powerful integration solution
        </h1>
        <p className="text-center text-gray-600 text-base sm:text-lg leading-relaxed px-4">
          It implies that users can leverage your product to connect with a wide range of tools,<br className="hidden sm:block" />
          enhancing
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <IntegrationCard
            key={index}
            imageSrc={card.imageSrc}
            imageAlt={card.imageAlt} title={''} />
        ))}
      </div>
    </div>
  );
}
