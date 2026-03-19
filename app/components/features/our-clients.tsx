'use client';

import React from 'react';
import Image from 'next/image';

interface Client {
  name: string;
  imageSrc: string;
}

export default function OurClients(): React.ReactElement {
  const clients: Client[] = [
    { name: 'OdeaoLabs', imageSrc: '/svg/brand-09.svg' },
    { name: 'EasyTax', imageSrc: '/svg/brand-03.svg' },
    { name: 'QuartzAI', imageSrc: '/svg/brand-04.svg' },
    { name: 'Warpspeed', imageSrc: '/svg/brand-05.svg' },
    { name: 'Powersurge', imageSrc: '/svg/brand-06.svg' },
    { name: 'Goodwell', imageSrc: '/svg/brand-07.svg' },
    { name: 'Stacked Lab', imageSrc: '/svg/brand-08.svg' },
    { name: 'Nietzsche', imageSrc: '/svg/brand-02.svg' },
  ];

  return (
    <div className="min-h-screen bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900">
            Our Clients
          </h2>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg sm:rounded-xl lg:rounded-2xl p-2 sm:p-3 lg:p-4 flex items-center justify-center min-h-32 sm:min-h-40 lg:min-h-48 hover:shadow-md transition-shadow"
            >
              <div className="text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40">
                  <Image
                    src={client.imageSrc}
                    alt={client.name}
                    width={240}
                    height={240}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </div>
  );
}