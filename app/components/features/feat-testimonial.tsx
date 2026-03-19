"use client";

import React, { useState, useRef } from "react";
import { Star } from "lucide-react";

interface Testimonial {
  text: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: "We engaged Fixora to help us develop a new marketing transition strategy, and the impact has been remarkable, and this app delivered the interactive charts and real-time data helped me track my performance like never before.",
    name: "André Garcia",
    role: "Product Manager",
  },
  {
    text: "Fixora transformed the way our team collaborates. The seamless integrations and intuitive interface made onboarding a breeze, and our productivity has skyrocketed since day one.",
    name: "Sofia Marchetti",
    role: "Head of Operations",
  },
  {
    text: "I was skeptical at first, but Fixora exceeded all expectations. The analytics dashboard alone is worth every penny — clear, actionable, and always up to date.",
    name: "James Okafor",
    role: "Growth Lead",
  },
];

const sideProfiles = [
  { src: "/profile1.png", position: "top-[12%] left-[3%]" },
  { src: "/profile2.png", position: "top-[44%] left-[8%]" },
  { src: "/profile3.png", position: "bottom-[12%] left-[3%]" },
  { src: "/profile7.png", position: "top-[12%] right-[3%]" },
  { src: "/profile8.png", position: "top-[44%] right-[8%]" },
  { src: "/profile9.png", position: "bottom-[12%] right-[3%]" },
];

const Stars: React.FC = () => (
  <div className="flex justify-center gap-1 mb-5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const FeatTestimonial: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const total = testimonials.length;

  const goTo = (index: number) => {
    setCurrent((index + total) % total);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
  };

  const onMouseUp = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const delta = e.clientX - dragStartX.current;
    if (delta < -60) goTo(current + 1);
    else if (delta > 60) goTo(current - 1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - dragStartX.current;
    if (delta < -60) goTo(current + 1);
    else if (delta > 60) goTo(current - 1);
  };

  return (
    <section className="relative bg-gray-50 py-20 px-6 overflow-hidden">
      {sideProfiles.map((p, i) => (
        <div key={i} className={`absolute ${p.position} hidden lg:block pointer-events-none`}>
          <img
            src={p.src}
            alt=""
            className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
          />
        </div>
      ))}

      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 mb-14">
          Our customer's experience
        </h2>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onMouseLeave={() => { isDragging.current = false; }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="min-w-full cursor-grab active:cursor-grabbing select-none px-2"
              >
                <Stars />
                <p className="text-gray-900 text-[1.7rem] md:text-[2rem] font-normal tracking-tighter mb-4 mt-1" style={{ lineHeight: "1.05" }}>
                  {t.text}
                </p>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-gray-900 font-bold text-xl">{t.name}</span>
                  <span className="text-gray-500 text-lg">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? "bg-blue-600 w-8" : "bg-gray-300 w-6"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatTestimonial;