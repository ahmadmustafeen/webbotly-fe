"use client";

import { useState, useEffect, useRef } from "react";
import { User, LogOut, LayoutDashboard } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface ProfileBadgeProps {
  direction?: "up" | "down";
}

export function ProfileBadge({ direction = "down" }: ProfileBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/logout`, {
        method: "POST",
        credentials: "include"
      });
      document.cookie = "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      router.push("/sign-in");
    } catch (error) {
      console.error(error);
    }
  };

  const dropdownClass = direction === "up" 
    ? "bottom-full mb-2" 
    : "top-full mt-2";

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0B132B] text-white hover:bg-slate-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
        aria-label="User menu"
      >
        <User size={20} />
      </button>

      {isOpen && (
        <div className={`absolute right-0 w-48 bg-white rounded-lg shadow-xl border border-slate-100 py-1 z-50 overflow-hidden text-left ${dropdownClass}`}>
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
            <p className="text-sm font-semibold text-slate-900">My Account</p>
          </div>
          <Link 
            href="/dashboard/chatbots" 
            className="flex items-center px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0B132B] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <LayoutDashboard size={16} className="mr-3 text-slate-400" />
            Dashboard
          </Link>
          <button 
            onClick={handleLogout}
            className="flex w-full items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
          >
            <LogOut size={16} className="mr-3 text-red-500" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
