"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <section className="bg-white px-4 sm:px-8 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto">
        <div className="bg-blue-600 rounded-3xl p-8 sm:p-12">
          <div className="bg-white rounded-2xl px-8 sm:px-20 md:px-32 py-8 sm:py-12 relative overflow-hidden">

            <div className="absolute left-6 sm:left-10 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden sm:block">
              <Image src="/svg/mail.svg" alt="" aria-hidden width={96} height={96} />
            </div>

            <div className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden sm:block">
              <Image src="/svg/rocket.svg" alt="" aria-hidden width={80} height={110} />
            </div>

            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-3 sm:mb-4">
                Experience the Future of Software Automation Try Fixora Today !
              </h2>
              <p className="text-gray-500 text-base sm:text-lg md:text-xl leading-relaxed mb-6 sm:mb-7">
                Choose a topic &amp; create something better than before, get started from today.
                No Credit Card Required.
              </p>

              <div className="relative flex items-center justify-center">
                <div className="absolute -left-10 top-2 pointer-events-none hidden sm:block">
                  <Image src="/svg/arrow-1.svg" alt="" aria-hidden width={60} height={50} />
                </div>

                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0 w-full max-w-lg"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="flex-1 px-5 py-3.5 text-base text-gray-700 placeholder-gray-400 outline-none bg-white border border-gray-200 rounded-xl sm:rounded-r-none sm:rounded-l-xl shadow-sm"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 transition-colors text-white text-base font-semibold px-7 py-3.5 whitespace-nowrap rounded-xl sm:rounded-l-none sm:rounded-r-xl"
                  >
                    Subscribe
                  </button>
                </form>
              </div>

              <p className="text-xs sm:text-sm text-gray-400 mt-4">
                We care about your data in our{" "}
                <a href="#" className="underline hover:text-gray-600">
                  privacy policy
                </a>
                .
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}