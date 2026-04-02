"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function NewPasswordForm() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || !password || !email) {
      setError("All fields are required.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to reset password.");
      
      // Success: redirect to login
      router.push("/sign-in?reset=success");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClassName = "w-[82%] px-4 py-[13px] rounded-lg border border-gray-200 bg-white text-[0.9rem] text-gray-900 outline-none block mx-auto box-border mb-3.5";

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full overflow-x-hidden">
      {/* ── LEFT — Image ── */}
      <div className="relative overflow-hidden w-full lg:w-1/2 min-h-[72vw] lg:min-h-0 lg:h-screen flex-shrink-0">
        <Image
          src="/login.webp"
          alt="Auth background"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute top-5 left-5 z-10">
          <Image
            src="/svg/logo-mark.svg"
            alt="Logo"
            width={44}
            height={44}
            className="rounded-[10px] block"
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 p-5 lg:px-9 lg:pt-10 lg:pb-20 text-white">
          <blockquote className="text-[1.05rem] lg:text-[1.2rem] font-medium leading-[1.65] mb-3.5 mt-0">
            &ldquo;This software simplifies the website building process, making
            it a breeze to manage our online presence.&rdquo;
          </blockquote>
          <p className="font-bold text-base lg:text-[1.05rem] mb-[3px] mt-0">
            David Handerson
          </p>
          <p className="text-[0.9rem] lg:text-[0.95rem] opacity-75 m-0">
            Founder &amp; CEO
          </p>
        </div>
      </div>

      {/* ── RIGHT — Form ── */}
      <div className="w-full lg:w-1/2 min-h-auto lg:min-h-screen bg-[#f9fafb] flex items-center justify-center px-6 py-9 lg:px-16 lg:py-12 box-border">
        <div className="w-full max-w-[440px] mx-auto">
          <h1 className="text-[1.8rem] lg:text-[2.2rem] font-bold text-gray-900 text-center mb-2 mt-0">
            Set New Password
          </h1>
          <p className="text-center text-[0.95rem] text-gray-600 mb-[30px]">
            Please enter your OTP and a new password.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              readOnly={!!searchParams.get("email")}
              className={`${inputClassName} ${searchParams.get("email") ? 'bg-gray-100 text-gray-500' : ''}`}
            />

            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="6-digit OTP"
              maxLength={6}
              required
              className={inputClassName}
            />
            
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New Password (min 8 chars)"
              required
              className={inputClassName}
            />

            {error && (
              <p className="text-red-500 text-sm text-center mt-3 mb-0 w-[82%] mx-auto">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-[82%] block px-4 py-3.5 mt-5 mx-auto bg-blue-500 text-white border-none rounded-lg text-[0.95rem] font-semibold cursor-pointer box-border disabled:opacity-70"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>

          <p className="text-center text-[0.9rem] text-gray-600 mt-7 mb-0 w-[82%] mx-auto">
            Remember your password?{" "}
            <Link href="/sign-in" className="text-blue-500 font-medium no-underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
