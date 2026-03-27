"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

type AuthVariant = "login" | "register";
interface AuthFormProps {
  variant: AuthVariant;
}

function GoogleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" fill="none">
      <path d="M47.532 24.552c0-1.636-.145-3.2-.415-4.698H24.48v8.883h12.985c-.56 3.02-2.26 5.578-4.817 7.296v6.063h7.797c4.562-4.2 7.087-10.393 7.087-17.544z" fill="#4285F4" />
      <path d="M24.48 48c6.517 0 11.985-2.16 15.98-5.852l-7.797-6.063c-2.16 1.45-4.922 2.305-8.183 2.305-6.295 0-11.633-4.253-13.534-9.968H2.9v6.255C6.878 42.87 15.082 48 24.48 48z" fill="#34A853" />
      <path d="M10.946 28.422A14.37 14.37 0 0 1 10.2 24c0-1.534.263-3.026.746-4.422V13.32H2.9A23.96 23.96 0 0 0 .48 24c0 3.87.928 7.532 2.42 10.68l8.046-6.258z" fill="#FBBC05" />
      <path d="M24.48 9.61c3.548 0 6.728 1.22 9.23 3.617l6.922-6.922C36.456 2.382 30.994 0 24.48 0 15.082 0 6.878 5.13 2.9 13.32l8.046 6.258C12.847 13.863 18.185 9.61 24.48 9.61z" fill="#EA4335" />
    </svg>
  );
}

export default function AuthForm({ variant }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const isLogin = variant === "login";
  const title = isLogin ? "Log in" : "Create an account";
  const submitLabel = isLogin ? "Log in" : "Create account";
  const bottomText = isLogin ? "Have no account yet?" : "Already have an account?";
  const bottomLinkText = isLogin ? "Sign up" : "Log in";
  const bottomLinkHref = isLogin ? "/sign-up" : "/sign-in";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "/api/users/login" : "/api/users/register";
      const body = isLogin 
        ? { email, password } 
        : { email, password, firstName, lastName };
        
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body)
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        if (data.message === "Please verify your account. A new OTP has been sent to your email.") {
          router.push(`/otp-verification?email=${encodeURIComponent(email)}`);
          return;
        }
        throw new Error(data.message || "Something went wrong");
      }
      
      if (data.requiresVerification) {
         router.push(`/otp-verification?email=${encodeURIComponent(email)}`);
         return;
      }

      if (data.token) {
        document.cookie = `accessToken=${data.token}; path=/; max-age=${7 * 24 * 60 * 60}; samesite=lax`;
      }
      
      router.push("/dashboard/chatbots");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClassName = "w-[82%] px-4 py-3 rounded-lg border border-gray-200 bg-white text-base text-gray-900 outline-none block mx-auto box-border";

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
            width={300}
            height={300}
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

      <div className="w-full lg:w-1/2 min-h-auto lg:min-h-screen bg-[#f9fafb] flex items-center justify-center px-6 py-9 lg:px-16 lg:py-12 box-border">
        <div className="w-full max-w-[440px] mx-auto">
          {/* Title */}
          <h1 className="text-[1.75rem] lg:text-[2.2rem] font-bold text-gray-900 text-center mb-[30px] mt-0">
            {title}
          </h1>

          <button
            type="button"
            onClick={() => console.log("Google sign-in")}
            className="w-[82%] flex items-center justify-center gap-2.5 px-4 py-3 bg-white border border-gray-300 rounded-lg text-base font-medium text-gray-700 cursor-pointer shadow-sm box-border mx-auto"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          {/* OR */}
          <div className="text-center my-5 mx-auto text-base text-gray-900 font-medium w-[82%]">
            OR
          </div>

          {!isLogin && (
            <div className="flex gap-2 w-[82%] mx-auto mb-3.5">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                required
                className="w-1/2 px-4 py-3 rounded-lg border border-gray-200 bg-white text-base text-gray-900 outline-none box-border"
              />
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
                required
                className="w-1/2 px-4 py-3 rounded-lg border border-gray-200 bg-white text-base text-gray-900 outline-none box-border"
              />
            </div>
          )}

          {/* Email */}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            className={inputClassName}
          />

          {/* Password */}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className={`${inputClassName} mt-3.5`}
          />

          {/* Remember me + Forgot */}
          <div className="flex items-center justify-between mt-3.5 w-[82%] mx-auto">
            <div
              className="flex items-center gap-2 cursor-pointer select-none"
              onClick={() => setRememberMe(!rememberMe)}
            >
              <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center flex-shrink-0 border ${rememberMe ? 'bg-blue-500 border-none' : 'bg-gray-100 border-gray-300'}`}>
                {rememberMe && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className="text-[0.95rem] text-gray-700">Remember me?</span>
            </div>
            <Link href="/forgot-password" className="text-[0.95rem] text-blue-500 font-medium no-underline">
              Forgot password
            </Link>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mt-3 mb-0 w-[82%] mx-auto">{error}</p>
          )}

          {/* Submit button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-[82%] block px-4 py-[13px] mt-5 mx-auto bg-blue-500 text-white border-none rounded-lg text-base font-semibold cursor-pointer box-border disabled:opacity-70"
          >
            {loading ? "Please wait..." : submitLabel}
          </button>

          {/* Bottom link */}
          <p className="text-center text-[0.98rem] text-gray-600 mt-7 mb-0 w-[82%] mx-auto">
            {bottomText}{" "}
            <Link href={bottomLinkHref} className="text-blue-500 font-medium no-underline">
              {bottomLinkText}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

