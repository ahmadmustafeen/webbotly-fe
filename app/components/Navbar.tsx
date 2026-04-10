"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ProfileBadge } from "./ProfileBadge";
import Image from "next/image";

const NavItems = [
  { id: 1, label: "Home", href: "/" },
  { id: 3, label: "About", href: "/about" },
  { id: 4, label: "Pricing", href: "/pricing" },
  { id: 5, label: "Privacy Policy", href: "/privacy-policy" },
  { id: 5, label: "Terms of Service", href: "/terms-of-use" },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(document.cookie.includes("accessToken="));
  }, []);

  return (
    <nav className="bg-white sticky top-0 z-50">
      <div className="flex justify-between items-center w-11/12 mx-auto py-6 px-4 md:px-8">
     
        <Link href="/" className="flex justify-center items-center w-fit gap-x-2">
          <Image src="/images/src/title-without-logo.png" alt="webbotly" width={200} height={40} className="" />
        </Link>

        
        <div className="hidden lg:flex gap-x-10 justify-center items-center">
          {NavItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-gray-900 text-base font-semibold hover:text-blue-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        
        <div className="hidden lg:flex items-center gap-x-4">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard/chatbots" className="text-gray-900 text-base font-semibold hover:text-blue-600 transition-colors mr-2">
                Dashboard
              </Link>
              <ProfileBadge />
            </>
          ) : (
            <>
              <Link href="/sign-in" className="text-gray-900 text-base font-semibold hover:text-blue-600 transition-colors">
                Log In
              </Link>
              <Link href="/sign-up" className="w-fit px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-semibold">
                Start Free Trial
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-900 hover:text-blue-600 focus:outline-none transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

    
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-6 px-8 flex flex-col gap-y-4 shadow-lg absolute w-full left-0">
          {NavItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-900 text-lg font-semibold hover:text-blue-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-4">
            {isLoggedIn ? (
              <div className="flex items-center justify-between px-2">
                <Link
                  href="/dashboard/chatbots"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-900 text-lg font-semibold hover:text-blue-600"
                >
                  Dashboard
                </Link>
                <ProfileBadge />
              </div>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-900 text-lg font-semibold hover:text-blue-600"
                >
                  Log In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-3 bg-gray-900 text-white rounded-lg font-semibold"
                >
                  Start Free Trial
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export { Navbar }