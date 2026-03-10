"use client";

import { DashboardVisual, Hero, HowItWorks, Navbar } from './components';


export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <DashboardVisual />
      <HowItWorks />
    </div>
  );
}
