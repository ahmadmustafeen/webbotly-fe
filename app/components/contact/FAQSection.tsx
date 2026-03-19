"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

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
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 14-day money-back guarantee. If you are not satisfied, contact our support team for a full refund.",
  },
];

const FAQItem: React.FC<{ item: FAQItem; isOpen: boolean; onToggle: () => void }> = ({
  item,
  isOpen,
  onToggle,
}) => (
  <div className="border-b border-gray-200 last:border-0">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between py-5 text-left gap-4"
    >
      <span className={`text-base font-semibold ${isOpen ? "text-gray-900" : "text-gray-500"}`}>
        {item.question}
      </span>
      <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
        {isOpen ? <X className="w-4 h-4 text-gray-600" /> : <Plus className="w-4 h-4 text-gray-600" />}
      </span>
    </button>
    {isOpen && (
      <p className="text-gray-600 text-sm leading-relaxed pb-5">{item.answer}</p>
    )}
  </div>
);

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="bg-white px-4 md:px-16 py-12 md:py-16">
      <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 text-center mb-10 md:mb-12">
        Frequenlty asked questions:
      </h2>
      <div className="max-w-2xl w-full mx-auto bg-gray-100 rounded-2xl px-6 md:px-8 py-2">
        {faqs.map((item, index) => (
          <FAQItem
            key={item.question}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
          />
        ))}
      </div>
    </section>
  );
};

export default FAQSection;