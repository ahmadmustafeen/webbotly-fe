"use client";

import { ClipboardList, GitBranch } from "lucide-react";
import { useRouter } from "next/navigation";

export function CoreValues() {
    const router = useRouter()
    return (
        <section className="bg-[#F9F9FA] px-4 sm:px-6 md:px-10 py-8 sm:py-12 md:py-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 md:gap-8">

                <div className="bg-[#F2F2F2] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 mb-3 sm:mb-4 md:mb-5 leading-tight">
                            Our core values
                        </h2>
                        <p className="text-gray-900 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 md:mb-12">
                            Welcome to our Webbotly. We are dedicated to creating intelligent solutions that empower businesses and delight users.
                        </p>

                        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-10 sm:mb-12 md:mb-14">
                            <div>
                                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 md:mb-4">
                                    <ClipboardList className="text-white w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
                                </div>
                                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                                    Innovation
                                </h3>
                                <p className="text-sm sm:text-base md:text-lg text-gray-900 leading-relaxed">
                                    We embrace innovation as the foundation of everything we do, constantly improving our AI to solve real-world challenges.
                                </p>
                            </div>

                            <div>
                                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 md:mb-4">
                                    <GitBranch className="text-white w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
                                </div>
                                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                                    Continuous Improvement
                                </h3>
                                <p className="text-sm sm:text-base md:text-lg text-gray-900 leading-relaxed">
                                    We strive to refine our products and processes, learning from every interaction to make our chatbots smarter and more effective.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 pt-5 md:pt-6 border-t border-gray-100">
                        {["Empowerment", "Impact", "Customer-Centricity"].map((label) => (
                            <label key={label} className="flex items-center gap-2 cursor-pointer">
                                <span className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center border-2 border-gray-900 rounded-sm  shrink-0">
                                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-900" viewBox="0 0 10 10" fill="none">
                                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <span className="text-sm sm:text-base md:text-lg text-gray-900 font-medium">{label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-5 sm:gap-6 md:gap-8">
                    <div className="bg-[#F2F2F2] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 flex-1">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-gray-900 mb-3 sm:mb-4 md:mb-5 leading-tight">
                            Ready to transform your business?
                        </h2>
                        <p className="text-gray-900 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-7 md:mb-8">
                            Start building your intelligent AI chatbot today and unlock your business’s full potential.
                        </p>
                        <button
                            onClick={() => router.push("/sign-in")}
                            className="bg-blue-600 cursor-pointer hover:bg-blue-700 active:scale-95 transition-all text-white text-sm sm:text-base font-semibold px-7 sm:px-8 md:px-10 py-3 sm:py-3.5 rounded-lg sm:rounded-xl w-full sm:w-auto">
                            Sign in
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-8">
                        <div className="bg-[#F2F2F2] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col items-center justify-center">
                            <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-600 mb-1 md:mb-2">10K+</p>
                            <p className="text-xs sm:text-sm md:text-base text-gray-900 text-center">Chats</p>
                        </div>
                        <div className="bg-[#F2F2F2] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col items-center justify-center">
                            <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-600 mb-1 md:mb-2">40%+</p>
                            <p className="text-xs sm:text-sm md:text-base text-gray-900 text-center">more traffic conversions</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
