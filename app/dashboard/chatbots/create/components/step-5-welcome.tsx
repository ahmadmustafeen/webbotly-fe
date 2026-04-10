import { useState, useEffect } from "react";
import { ButtonContinue } from "./ButtonContinue";

interface Step5Props {
    onBack: () => void;
    onComplete: () => void;
    welcomeMessage: string;
    setWelcomeMessage: (msg: string) => void;
    isCreating?: boolean;
    chatbotId?: string
}

const presetMessages = [
    {
        id: "professional",
        title: "Professional Consultant",
        message: "Hello! 👋\nI'm here to help you find the right solution.\nWhat can I assist you with today?",
    },
    {
        id: "friendly-assistant",
        title: "Friendly Assistant",
        message: "Hey there! 👋\nWelcome! Let me know how I can help you today.",
    },
    {
        id: "expert",
        title: "Expert Advisor",
        message: "Hi!\nI'd be happy to help with your project or questions.\nWhat are you looking for today?",
    },
    {
        id: "quick-sales",
        title: "Quick Sales Qualifier",
        message: "Hi 👋\nAre you looking for pricing, a demo, or more information?",
    },
    {
        id: "premium",
        title: "Premium Concierge",
        message: "Welcome!\nI'm here to assist you with anything you need. How may I help you today?",
    },
    {
        id: "friendly-sales",
        title: "Friendly Sales Consultant",
        message: "Hi there! 👋\nGreat to have you here! I'm here to answer any questions and help you out.\nWhat brings you here today?",
    },
];

export function Step5Welcome({ onBack, onComplete, welcomeMessage, setWelcomeMessage, isCreating, chatbotId }: Step5Props) {
    const [tab, setTab] = useState<"preset" | "custom">("preset");
    const [selectedPreset, setSelectedPreset] = useState("professional");

    useEffect(() => {
        if (tab === "preset") {
            const preset = presetMessages.find((p) => p.id === selectedPreset);
            if (preset) {
                setWelcomeMessage(preset.message);
            }
        }
    }, [selectedPreset, tab, setWelcomeMessage]);

    return (
        <>
            <div className="my-5 flex items-center justify-between pt-6 border-t border-slate-200">
                <button
                    onClick={onBack}
                    className="rounded-lg cursor-pointer border border-slate-200 bg-white px-6 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                    ← Back
                </button>
                <ButtonContinue
                    onClick={onComplete}
                    isLoading={isCreating}
                />
                <button
                    onClick={onComplete}
                    disabled={isCreating}
                    className="rounded-lg cursor-pointer bg-[#0B132B] px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isCreating ? chatbotId ? "Editing..." : "Creating..." : chatbotId ? "Edit Chatbot" : "Create chatbot"}
                </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="mb-6">
                    <label className="mb-2 block text-sm font-medium text-slate-900">Select Message Type</label>
                    <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                        <button
                            onClick={() => setTab("preset")}
                            className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${tab === "preset" ? "bg-white text-[#0B132B] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            Preset Messages
                        </button>
                        <button
                            onClick={() => setTab("custom")}
                            className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${tab === "custom" ? "bg-white text-[#0B132B] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            Custom Message
                        </button>
                    </div>
                </div>

                {tab === "preset" ? (
                    <div className="mb-10 space-y-4">
                        <label className="block text-sm font-medium text-slate-900">Choose a Preset Message</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {presetMessages.map((preset) => {
                                const isSelected = selectedPreset === preset.id;
                                return (
                                    <div
                                        key={preset.id}
                                        onClick={() => setSelectedPreset(preset.id)}
                                        className={`cursor-pointer rounded-xl border p-4 transition-all ${isSelected
                                            ? "border-[#0B132B] bg-white ring-1 ring-[#0B132B]"
                                            : "border-slate-200 hover:border-slate-300"
                                            }`}
                                    >
                                        <div className="mb-2 flex items-center justify-between">
                                            <h4 className="font-semibold text-slate-900">{preset.title}</h4>
                                            {isSelected && <span className="text-[#0B132B]">✓</span>}
                                        </div>
                                        <p className="whitespace-pre-line text-sm text-slate-500">{preset.message}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="mb-10 space-y-4">
                        <label className="block text-sm font-medium text-slate-900">Create Your Custom Message</label>
                        <textarea
                            value={welcomeMessage}
                            onChange={(e) => setWelcomeMessage(e.target.value)}
                            rows={6}
                            className="w-full rounded-xl border border-slate-200 p-4 text-sm text-slate-900 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                            placeholder="Type your welcome message here...&#10;Example:&#10;Hi! 👋&#10;Welcome to our website!&#10;How can I help you today?"
                        />
                        <p className="text-xs text-amber-600 flex items-center gap-1">
                            💡 Tip: Use emojis and line breaks to make your message more engaging
                        </p>
                    </div>
                )}

            </div>
        </>

    );
}

