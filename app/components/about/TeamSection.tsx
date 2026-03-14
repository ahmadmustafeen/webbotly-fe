"use client";

import React from "react";
import { Twitter, Linkedin, Globe } from "lucide-react";

interface TeamMember {
    name: string;
    role: string;
    image: string;
}

const members: TeamMember[] = [
    { name: "Nilson Laurent", role: "Founder", image: "/images/01.jpg" },
    { name: "Jason Chedjou", role: "Developer", image: "/images/02.jpg" },
    { name: "Zouhir Naji", role: "Developer", image: "/images/03.jpg" },
    { name: "Zaid Schwartz", role: "Designer", image: "/images/04.jpg" },
    { name: "Sarah Mandella", role: "Support", image: "/images/05.jpg" },
    { name: "Zouhir Naji", role: "Developer", image: "/images/06.jpg" },
    { name: "Zaid Schwartz", role: "Designer", image: "/images/07.jpg" },
    { name: "Sarah Mandella", role: "Support", image: "/images/08.jpg" },
];

export function TeamSection() {
    return (
        <section className="bg-white px-6 sm:px-10 py-12 sm:py-16 md:py-20">
            <div className="max-w-none">

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-tight mb-3">
                    The amazing team behind <br className="hidden sm:block" /> Tech business
                </h2>
                <p className="text-gray-500 text-base sm:text-lg md:text-xl mb-10 sm:mb-12">
                    Together, let's create something amazing !
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-10 px-2 sm:px-4">
                    {members.map((member, i) => (
                        <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover"
                            />
                            <div className="p-4 sm:p-5">
                                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-900">{member.name}</p>
                                <p className="text-sm sm:text-base text-gray-500 mb-3">{member.role}</p>
                                <div className="flex items-center gap-3">
                                    <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors">
                                        <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </a>
                                    <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors">
                                        <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </a>
                                    <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors">
                                        <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white text-base font-semibold px-8 py-4 rounded-xl">
                    Join our team
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </button>

            </div>
        </section>
    );
}
