"use client";

import React from "react";
import { Star, BadgeCheck } from "lucide-react";

interface Review {
  text: string;
  name: string;
  handle: string;
  avatar: string;
}

const reviews: Review[] = [
  {
    text: "We've been using Fixora to kick start every new project and can't imagine working without it.",
    name: "Ammar Foley",
    handle: "@ammarfoley",
    avatar: "https://i.pravatar.cc/60?img=11",
  },
  {
    text: "From concept to completion, Fixora helps us deliver outstanding designs faster than ever.",
    name: "Kari Rasmussen",
    handle: "@itskari",
    avatar: "https://i.pravatar.cc/60?img=5",
  },
  {
    text: "Every project starts with Fixora which has 10x'd our output. It saves us time while keeping the quality top-notch.",
    name: "Oley Shroeder",
    handle: "@oleyshroeder",
    avatar: "https://i.pravatar.cc/60?img=8",
  },
  {
    text: "Fixora has quickly become our go-to resource for every design project. The results are consistently amazing.",
    name: "Zayd Lane",
    handle: "@Zayd_ux",
    avatar: "https://i.pravatar.cc/60?img=12",
  },
  {
    text: "Fixora offers exactly what we need to get started quickly. It has helped us cut down on design time significantly!",
    name: "Eduard Franz",
    handle: "@eduardfranz",
    avatar: "https://i.pravatar.cc/60?img=15",
  },
  {
    text: "Fixora offers everything we need to get started on UI projects quickly. We go from zero to one, insanely fast.",
    name: "Ashwin Santiago",
    handle: "@ashwinsantiago",
    avatar: "https://i.pravatar.cc/60?img=17",
  },
];

const Stars: React.FC = () => (
  <div className="flex gap-1 mb-5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 flex flex-col justify-between gap-6">
    <div>
      <Stars />
      <p className="text-gray-800 text-lg leading-relaxed">{review.text}</p>
    </div>
    <div className="flex items-center gap-4">
      <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full object-cover" />
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-base font-bold text-gray-900">{review.name}</span>
          <BadgeCheck className="w-5 h-5 text-blue-600 fill-blue-100" />
        </div>
        <span className="text-base text-gray-500">{review.handle}</span>
      </div>
    </div>
  </div>
);

const ClientsReview: React.FC = () => (
  <section className="bg-white px-6 md:px-16 py-16">
    <div className="max-w-[1300px] mx-auto">
      <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 text-center mb-4">
        What clients said:
      </h2>
      <p className="text-center text-gray-500 text-lg mb-14">
        Hear first-hand from our incredible community of customers.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <ReviewCard key={review.handle} review={review} />
        ))}
      </div>
    </div>
  </section>
);

export default ClientsReview;