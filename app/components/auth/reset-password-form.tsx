"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ResetPasswordForm() {
  const [email, setEmail] = useState("");
  const [notRobot, setNotRobot] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notRobot) {
      alert("Please confirm you're not a robot.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send reset link");
      
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClassName = "w-[82%] px-4 py-[13px] rounded-lg border border-gray-200 bg-white text-[0.9rem] text-gray-900 outline-none block mx-auto box-border";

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

        {/* Logo */}
        {/* <div className="absolute top-5 left-5 z-10">
          <Image
            src="/images/src/logo-with-title.png"
            alt="Logo"
            width={44}
            height={44}
            className="rounded-[10px] block"
          />
        </div> */}

        {/* Testimonial */}
        {/* <div className="absolute bottom-0 left-0 right-0 z-10 p-5 lg:px-9 lg:pt-10 lg:pb-20 text-white">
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
        </div> */}
      </div>

      {/* ── RIGHT — Form ── */}
      <div className="w-full lg:w-1/2 min-h-auto lg:min-h-screen bg-[#f9fafb] flex items-center justify-center px-6 py-9 lg:px-16 lg:py-12 box-border">

        <div className="w-full max-w-[440px] mx-auto">
          {/* Title */}
          <h1 className="text-[1.8rem] lg:text-[2.2rem] font-bold text-gray-900 text-center mb-[30px] mt-0">
            Reset password
          </h1>

          {submitted ? (
            /* ── Success State ── */
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <p className="text-[0.9rem] text-gray-700 mb-6">
                We&apos;ve sent a reset link to{" "}
                <span className="font-semibold text-gray-900">{email}</span>.
                Please check your inbox.
              </p>
              <Link href="/sign-in" className="text-[0.9rem] text-blue-500 font-medium no-underline">
                Back to Sign in
              </Link>
            </div>
          ) : (
            /* ── Form ── */
            <>
              {/* Email input */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className={inputClassName}
              />

              {/* Not a robot */}
              <div
                className="flex items-center gap-2 mt-4 w-[82%] mx-auto cursor-pointer select-none"
                onClick={() => setNotRobot(!notRobot)}
              >
                <div className={`w-5.5 h-5.5 rounded-[5px] flex items-center justify-center flex-shrink-0 border-2 ${notRobot ? 'bg-blue-500 border-none' : 'bg-white border-gray-300'}`}>
                  {notRobot && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className="text-[0.9rem] text-gray-700">I&apos;m not a robot.</span>
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center mt-3 mb-0 w-[82%] mx-auto">{error}</p>
              )}

              {/* Submit button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="w-[82%] block px-4 py-3.5 mt-5 mx-auto bg-blue-500 text-white border-none rounded-lg text-[0.95rem] font-semibold cursor-pointer box-border disabled:opacity-70"
              >
                {loading ? "Sending..." : "Reset my password"}
              </button>

              {/* Bottom link */}
              <p className="text-center text-[0.9rem] text-gray-600 mt-7 mb-0 w-[82%] mx-auto">
                Remember your password?{" "}
                <Link href="/sign-in" className="text-blue-500 font-medium no-underline">
                  Sign in
                </Link>
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}


