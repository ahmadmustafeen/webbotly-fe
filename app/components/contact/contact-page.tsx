"use client";

import React, { useState } from "react";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full name"
          value={form.fullName}
          onChange={handleChange}
          className="flex-1 px-5 py-4 border border-gray-300 rounded-lg text-base text-gray-700 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition bg-white"
        />
        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          className="flex-1 px-5 py-4 border border-gray-300 rounded-lg text-base text-gray-700 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition bg-white"
        />
      </div>

      <input
        type="text"
        name="subject"
        placeholder="Subject"
        value={form.subject}
        onChange={handleChange}
        className="w-full px-5 py-4 border border-gray-300 rounded-lg text-base text-gray-700 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition bg-white"
      />

      <textarea
        name="message"
        placeholder="Your message.."
        value={form.message}
        onChange={handleChange}
        rows={7}
        className="w-full px-5 py-4 border border-gray-300 rounded-lg text-base text-gray-700 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition resize-none bg-white"
      />

      <button
        onClick={handleSubmit}
        className="w-full py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-base font-semibold rounded-lg transition"
      >
        Send message
      </button>

      <p className="text-center text-base text-gray-500">
        Or drop us a message via{" "}
        <a
          href="mailto:hello@example.com"
          className="text-blue-600 hover:underline"
        >
          email
        </a>
        .
      </p>
    </div>
  );
};

const TestimonialCard: React.FC = () => (
  <div className="absolute bottom-16 left-20 right-10 text-white">
    <p className="text-2xl font-medium leading-snug mb-4 max-w-[400px]">
      &ldquo;This software simplifies the website building process, making it a
      breeze to manage our online presence.&rdquo;
    </p>
    <p className="text-xl font-semibold">David Larry</p>
    <p className="text-lg text-white/70">Founder &amp; CEO</p>
  </div>
);

const ContactCard: React.FC = () => (
  <div className="w-full bg-gray-50 rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col md:flex-row min-h-[520px]">
    <div className="relative w-full md:w-1/2 min-h-[360px] md:min-h-full flex-shrink-0 order-2 md:order-1">
      <img
        src="/hero-contact.jpg"
        alt="Person on phone at desk"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <TestimonialCard />
    </div>

    <div className="w-full md:w-1/2 px-8 py-8 flex flex-col justify-center order-1 md:order-2">
      <p className="text-base text-gray-500 mb-5">
        Have a question or feedback? Fill out the form below, and we&apos;ll get
        back to you as soon as possible.
      </p>
      <ContactForm />
    </div>
  </div>
);

const ContactPage: React.FC = () => (
  <main className="min-h-screen bg-white px-2 py-8 md:py-10">
    <div className="text-center mb-6">
      <h1 className="text-5xl md:text-6xl font-semibold tracking-tighter leading-tight text-gray-900 mb-3">
        Let&apos;s get in touch.
      </h1>
      <p className="text-gray-500 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
        Feel free to reach out to us using the options below, and our dedicated
        team will respond to your inquiries promptly.
      </p>
    </div>

    <div className="w-full max-w-[1400px] mx-auto px-4 md:px-10">
      <ContactCard />
    </div>
  </main>
);

export default ContactPage;