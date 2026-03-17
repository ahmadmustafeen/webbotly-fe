"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface Article {
  image: string;
  author: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
}

const articles: Article[] = [
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    author: "Olivia Rhye",
    date: "20 Jan 2025",
    title: "UX review presentations",
    description: "How do you create compelling presentations that wow and impress your managers?",
    tags: ["Design", "Presentation"],
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    author: "Phoenix Baker",
    date: "19 Jan 2025",
    title: "Migrating to Linear 101",
    description: "Linear helps streamline software projects, sprints, tasks, tools, and bug.",
    tags: ["SaaS", "Resaerch"],
  },
  {
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    author: "Lana Steiner",
    date: "18 Jan 2025",
    title: "Building your API stack",
    description: "The rise of RESTful APIs has been met by a rise in tools for creating, testing.",
    tags: ["Tools", "Software Development"],
  },
];

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
  <div className="flex-1 flex flex-col">
    <div className="rounded-2xl overflow-hidden mb-5 h-52 w-full">
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-full object-cover"
      />
    </div>
    <p className="text-blue-600 text-base font-semibold mb-2">
      {article.author} • {article.date}
    </p>
    <div className="flex items-start justify-between gap-2 mb-2">
      <h3 className="text-2xl font-semibold tracking-tighter text-gray-900">{article.title}</h3>
      <ArrowUpRight className="w-6 h-6 text-gray-600 flex-shrink-0 mt-1" />
    </div>
    <p className="text-gray-500 text-base mb-4 leading-relaxed">{article.description}</p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {article.tags.map((tag) => (
        <span
          key={tag}
          className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const ArticlesSection: React.FC = () => (
  <section className="bg-gray-50 px-4 md:px-16 py-12 md:py-16">
    <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 text-center mb-10 md:mb-12">
      Gain valuable insights
    </h2>
    <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-col md:flex-row gap-8 md:gap-10">
      {articles.map((article) => (
        <ArticleCard key={article.title} article={article} />
      ))}
    </div>
    <div className="text-center mt-12">
      <a
        href="#"
        className="text-blue-600 font-semibold text-base hover:underline inline-flex items-center gap-1"
      >
        View more articles →
      </a>
    </div>
  </section>
);

export default ArticlesSection;