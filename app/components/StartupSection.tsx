'use client'
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function StartupSection() {
  const router = useRouter()
  return (
    <section className="w-full px-3 sm:px-6 py-4 sm:py-8 bg-white">
      <div className="relative max-w-7xl mx-auto bg-linear-to-r from-[#0754ff] to-[#1c97dd] rounded-2xl overflow-hidden px-6 sm:px-10 lg:px-14 py-8 sm:py-10 lg:py-14 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0">

        <div className="absolute top-0 right-0 hidden lg:block w-52 h-52 pointer-events-none z-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/svg/ellipse-02.svg"
            alt="decoration"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-3 sm:gap-4 z-10 w-full lg:max-w-lg text-left items-start">
          <p className="text-white/80 text-base sm:text-lg lg:text-xl font-semibold">
            Smart AI for your business
          </p>
          <h1 className="text-white font-bold leading-none tracking-tighter
            text-[38px] sm:text-[50px] md:text-[58px] lg:text-[72px]
            whitespace-nowrap">
            Build and deploy<br />your AI chatbot<br />in minutes.
          </h1>
          <button
            onClick={() => router.push("/sign-in")}
            className='text-blue-500 cursor-pointer bg-white border-blue-500 border px-6 py-4 rounded-lg flex gap-x-3 justify-center items-center'>
            <p className='font-semibold text-lg text-blue-600'>
              Get Started
            </p>
            <div className='p-1 rounded-lg bg-blue-500'>
              <MoveUpRight className='text-white' size={18} />
            </div>
          </button>
        </div>

        <div className="relative z-10 lg:mr-8 w-full lg:w-auto flex justify-end">
          <Image
            src="/images/analytics.png"
            alt="Analytics Dashboard"
            width={480}
            height={320}
            className="object-contain w-[340px] sm:w-[430px] lg:w-[560px] h-auto"
          />
        </div>

      </div>
    </section>
  );
}