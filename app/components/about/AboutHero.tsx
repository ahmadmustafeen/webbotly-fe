"use client";

import React from "react";
import Image from "next/image";

export function AboutHero() {
    return (
        <section className="bg-white px-4 sm:px-6 md:px-10 py-10 sm:py-14 md:py-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                <div className="flex flex-col">
                    <div className="mb-5 sm:mb-6">
                        <span className="bg-blue-600 text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full">
                            About us
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-5 sm:mb-6">
                        Empower your business with next generation solutions.
                    </h1>

                    <hr className="border-gray-200 mb-5 sm:mb-6" />

                    <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10">
                        Welcome to Fixora, where innovation meets efficiency. Our
                        cloud-based software solutions.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-3">
                                {[
                                    "/images/avatar1.jpg",
                                    "/images/avatar2.jpg",
                                    "/images/avatar3.jpg",
                                ].map((src, i) => (
                                    <div key={i} className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-white overflow-hidden flex-shrink-0">
                                        <Image src={src} alt={`User ${i + 1}`} width={44} height={44} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                            <p className="text-gray-500 text-base sm:text-lg leading-snug w-[200px]">
                                10+millions users use our product worldwide.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-4xl sm:text-5xl font-black text-gray-900">4.8</span>
                            <div className="flex flex-col gap-0.5">
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-sm sm:text-base text-gray-500 font-medium whitespace-nowrap">Best rated company</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[480px] rounded-2xl overflow-hidden bg-gray-100">
                    <Image
                        src="/images/hero-about.jpg"
                        alt="Team working together"
                        width={900}
                        height={600}
                        className="w-full h-full object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
