'use client';

import React from 'react';
import {
  BarChart3,
  Link2,
  Lock,
  FileText,
  ClipboardList,
  Bell
} from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function EmpowerBusinessDaily(): React.ReactElement {
  const features: Feature[] = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Advanced analytics',
      description: 'Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.'
    },
    {
      icon: <Link2 className="w-6 h-6" />,
      title: 'Seamless integration',
      description: 'An all-in-one customer service platform that helps you balance everything your customers need to be happy.'
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Robust security',
      description: 'Measure what matters with Untitled\'s easy-to-use reports. You can filter, export, and drill down on the data in a couple of clicks.'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Customizable templates',
      description: 'Solve a problem or a win in a real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.'
    },
    {
      icon: <ClipboardList className="w-6 h-6" />,
      title: 'Automated Reports',
      description: 'Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: 'Reminders',
      description: 'We\'re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.'
    }
  ];

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20">

        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 mb-6 sm:mb-8">
            Empower your business daily with<br className="hidden sm:block" />
            tailored solutions
          </h1>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            It suggests that your design is innovative and forward-thinking, positioning it as a leader in the industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center px-8 sm:px-10 pt-8 sm:pt-10 pb-4 sm:pb-6 rounded-lg transition-all duration-300 hover:bg-gray-50"
            >
              <div className="flex justify-center mb-6 sm:mb-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>

              <h3 className="text-gray-900 font-medium text-xl sm:text-2xl mb-3 sm:mb-4 tracking-tight">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}