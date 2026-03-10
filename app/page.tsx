"use client";

import { MoveUpRight, Star } from 'lucide-react'
import Image from 'next/image';

const NavItems = [
  { id: 1, label: "Features", active: true },
  { id: 2, label: "Integrations", active: true },
  { id: 3, label: "About", active: true },
  { id: 4, label: "Pricing", active: true },
  { id: 4, label: "Contact", active: true },
]

interface iNavItem {
  id: number,
  label: string
}

const NavItem = ({ id, label }: iNavItem) => {
  return <p className="text-primary text-base font-semibold">{label}</p>
}

const Navbar = () => {
  return <div className="flex justify-between w-11/12 mx-auto py-6 px-8">
    {/* logo */}
    <div className="flex justify-center items-center w-fit gap-x-2">
      <div className="bg-red-700 w-10 h-10 rounded-xl" />
      <h1 className="text-lg text-primary font-bold">
        Webbotly
      </h1>
    </div>

    <div className="gap-x-10 flex justify-center items-center">
      {NavItems.map((item, key) => <NavItem {...item} key={key} />)}
    </div>

    {/* theme toggle button on right */}
    <div className="flex items-center gap-x-4">
      <NavItem id={3} label="Log In" />
      <button className="w-fit px-4 py-2 bg-primary rounded-lg">
        Start Free Trial
      </button>
    </div>
  </div>
}


const Hero = () => {
  return <div className="text-black py-14 flex justify-center items-center flex-col">
    <div className='flex justify-center items-center gap-x-2 border-blue-500 border rounded-full py-1 px-2'>
      <Star size={14} fill='#FDC800' className='text-yellow-400' />
      <p className='text-sm'>
        14 Days Free trial
      </p>
    </div>
    <h2 className="text-[80px] font-semibold w-4/5 tracking-tighter leading-24 text-center">Unlock growth potential <br /> of customer experiences</h2>
    <h3 className="pt-6 w-1/2 text-center tracking-normal font-light text-xl">
      Introduce the core value of the AI tools,
      Emphasising how they function as an intelligent business partner.
      <br />
      This section will provide a concise overview.
    </h3>
    <div className='flex gap-x-4 pt-12'>
      <button className='bg-blue-500 px-6 py-4 rounded-lg flex gap-x-3 justify-center items-center'>
        <p className='font-semibold text-lg text-white'>
          Get Started
        </p>
        <div className='p-1 rounded-lg bg-white'>
          <MoveUpRight className='text-blue-500' size={18} />
        </div>
      </button>
      <button className='text-blue-500 bg-white border-blue-500 border px-6 py-4 rounded-lg flex gap-x-3 justify-center items-center'>
        <p className='font-semibold text-lg text-black'>
          Get Started
        </p>
        <div className='p-1 rounded-lg bg-blue-500'>
          <MoveUpRight className='text-white' size={18} />
        </div>
      </button>
    </div>

  </div>
}


const DashboardVisual = () => {
  return <div className='w-11/12 mx-auto py-10'>
    <Image src={'/images/dashboard.png'} alt='Dashboard Image' className='rounded-xl border border-gray-200' height={2000} width={2000} />
  </div>
}


interface iHeadingWithSub {
  subHeading: string;
  heading: string;
}
const HeadingWithSub = ({ subHeading, heading }: iHeadingWithSub) => {
  return <div className='py-4 flex justify-center items-center flex-col'>
    <h4 className='text-xl text-blue-500 font-light pb-4'>{subHeading}</h4>
    <h3 className='text-5xl text-black max-w-xl text-center font-semibold'>{heading}</h3>
  </div>
}

const HowItWorks = () => {
  return <div className='h-screen'>
    <HeadingWithSub
      heading='Set up Webbotly for your organization in 3 steps.'
      subHeading='How it works'
    />

  </div>
}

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
