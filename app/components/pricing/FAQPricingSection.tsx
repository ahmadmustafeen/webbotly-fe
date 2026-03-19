"use client";

import React, { useState } from "react";
import { Plus, X, MessageSquare, ClipboardList } from "lucide-react";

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
      "Yes, you can use it for commercial projects. Our license allows for both personal and commercial use without any restrictions.",
  },
  {
    question: "Can I use it for multiple projects?",
    answer:
      "Absolutely! You can use it across as many projects as you need under a single license.",
  },
  {
    question: "Can I use this to create and sell a product?",
    answer:
      "Yes, you are free to build and sell products using our platform. Just ensure you comply with our terms of service.",
  },
];

const AccordionItem: React.FC<{
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ item, isOpen, onToggle }) => (
  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
    >
      <span className="text-lg font-semibold text-gray-800">{item.question}</span>
      <span className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center flex-shrink-0">
        {isOpen ? <X className="w-4 h-4 text-gray-600" /> : <Plus className="w-4 h-4 text-gray-600" />}
      </span>
    </button>
    {isOpen && (
      <div className="px-6 pb-5">
        <p className="text-gray-500 text-base leading-relaxed">{item.answer}</p>
      </div>
    )}
  </div>
);

const FAQPricingSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  return (
    <section className="bg-white px-6 md:px-16 py-16">
      <div className="max-w-[1300px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 text-center mb-4">
          Frequently asked questions
        </h2>
        <p className="text-center text-gray-500 text-lg mb-14">
          Everything you need to know about Fixora and our software.
        </p>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex flex-col gap-4 w-full lg:max-w-[600px]">
            {faqs.map((item, index) => (
              <AccordionItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>

          <div className="w-full lg:flex-1 bg-gray-100 rounded-2xl p-10 flex flex-col items-center text-center gap-5 flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 leading-snug">
              Do you have a different question?
            </h3>
            <p className="text-gray-500 text-base leading-relaxed">
              Find quick answers to your questions in our FAQs.
            </p>
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-xl flex items-center justify-center gap-2 transition">
              Find your answers here
              <ClipboardList className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQPricingSection;