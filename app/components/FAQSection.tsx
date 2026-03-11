"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { HeadingWithSub } from './HeadingWithSub';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Do I need to know about how to code?",
    answer:
      "Yes, you need to have a fair amount of knowledge in dealing with HTML/CSS as well as JavaScript in order to be able to use Fixora.",
  },
  {
    question: "Can I use it for commercial projects?",
    answer:
      "Absolutely! Fixora is designed for both personal and commercial use. Once you purchase a license, you can use it across all your commercial projects without any additional fees.",
  },
  {
    question: "Can I use it for multiple projects?",
    answer:
      "Yes, depending on your plan, you can use Fixora across multiple projects. Our Business plan includes unlimited project usage, making it ideal for agencies and growing teams.",
  },
  {
    question: "Can I use this to create and sell a product?",
    answer:
      "You can use Fixora to build and sell your own products and services. However, you may not resell or redistribute Fixora itself as a standalone product.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 30-day money-back guarantee. If you're not satisfied with Fixora for any reason within 30 days of purchase, contact our support team and we'll issue a full refund.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full px-4 py-20 sm:px-6 lg:px-8" style={{background: "linear-gradient(180deg, #daeef8 0%, #edf6fb 60%, #f5fbff 100%)"}}>
      {/* Header */}
      <div className="text-center mb-14">
        <HeadingWithSub 
          subHeading="Faq"
          heading="Frequently asked questions"
        />
        <p className="text-gray-600 text-lg sm:text-xl mt-5">
          Everything we need to know about fixora software.
        </p>
      </div>

      {/* Accordion */}
      <div className="max-w-7xl mx-auto flex flex-col divide-y divide-gray-300">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="py-6">
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left group"
                aria-expanded={isOpen}
              >
                <span className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-gray-500 transition-colors duration-200">
                  {faq.question}
                </span>

                {/* Smooth icon transition using rotate + opacity */}
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 group-hover:bg-gray-300 group-hover:text-gray-700 transition-all duration-200 relative overflow-hidden">
                  <span
                    className="absolute transition-all duration-300"
                    style={{
                      opacity: isOpen ? 0 : 1,
                      transform: isOpen ? "rotate(90deg) scale(0.5)" : "rotate(0deg) scale(1)",
                    }}
                  >
                    <Plus size={16} strokeWidth={2.5} />
                  </span>
                  <span
                    className="absolute transition-all duration-300"
                    style={{
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.5)",
                    }}
                  >
                    <X size={16} strokeWidth={2.5} />
                  </span>
                </span>
              </button>

              {/* Smooth answer expand */}
              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: isOpen ? "300px" : "0px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <p className="mt-4 text-lg sm:text-xl text-gray-600 leading-relaxed pr-12">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}