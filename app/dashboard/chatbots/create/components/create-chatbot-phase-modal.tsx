"use client";

import React from "react";

interface CreateChatbotPhaseModalProps {
  open: boolean;
  isCreating: boolean;
  message: string;
}

export function CreateChatbotPhaseModal({
  open,
  isCreating,
  message,
}: CreateChatbotPhaseModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <div className="flex items-center gap-3">
          <div
            className={`h-9 w-9 rounded-full border-2 border-[#0B132B] border-t-transparent ${
              isCreating ? "animate-spin" : ""
            }`}
          />
          <h3 className="text-lg font-semibold text-slate-900">
            Creating chatbot
          </h3>
        </div>
        <p className="mt-4 whitespace-pre-line text-sm text-slate-600">
          {message}
        </p>
      </div>
    </div>
  );
}

