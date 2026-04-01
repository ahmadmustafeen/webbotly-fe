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
    question: "Do I need coding skills to use the chatbot?",
    answer:
      "No coding skills are required. Our AI chatbot can be integrated into your website with simple copy-and-paste instructions, making it easy for anyone to set up.",
  },
  {
    question: "Can I use the chatbot for commercial projects?",
    answer:
      "Yes! Once you subscribe to a plan, you can use the chatbot across any of your commercial websites or services without extra fees.",
  },
  {
    question: "Can I use the chatbot for multiple websites?",
    answer:
      "Absolutely. Depending on your plan, you can deploy the chatbot on multiple websites. Our Business plan offers unlimited website integrations, perfect for agencies and larger teams.",
  },
  {
    question: "Can I create and sell products using the chatbot?",
    answer:
      "Yes, you can use the chatbot to enhance or sell your own products and services. However, the chatbot itself cannot be resold or redistributed as a standalone product.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 30-day money-back guarantee. If the chatbot doesn’t meet your needs within 30 days of purchase, contact our support team for a full refund.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full px-4 py-20 sm:px-6 lg:px-8" style={{ background: "linear-gradient(180deg, #daeef8 0%, #edf6fb 60%, #f5fbff 100%)" }}>
      {/* Header */}
      <div className="text-center mb-14">
        <HeadingWithSub
          subHeading="Faq"
          heading="Frequently asked questions"
        />
        <p className="text-gray-600 text-lg sm:text-xl mt-5">
          Based on relevant queries.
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