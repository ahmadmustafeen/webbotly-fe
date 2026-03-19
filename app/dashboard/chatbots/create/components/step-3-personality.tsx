import { UserCircle, Briefcase, Smile, GraduationCap, Zap, Crown } from "lucide-react";
import { useState } from "react";

interface Step3Props {
    onNext: () => void;
    onBack: () => void;
}

const personalities = [
    {
        id: "friendly-sales",
        title: "Friendly Sales Consultant",
        description: "A mix of friendly, professional, and slightly persuasive to guide visitors toward booking a meeting or leaving their details.",
        icon: UserCircle,
        recommended: true,
    },
    {
        id: "professional",
        title: "Professional Consultant",
        description: "Professional, helpful, and direct. Best for B2B and service companies.",
        icon: Briefcase,
        recommended: false,
    },
    {
        id: "friendly-assistant",
        title: "Friendly Assistant",
        description: "Warm and casual to make visitors comfortable. Good for small/local businesses.",
        icon: Smile,
        recommended: false,
    },
    {
        id: "expert",
        title: "Expert Advisor",
        description: "Confident and knowledgeable. Best for high-ticket services.",
        icon: GraduationCap,
        recommended: false,
    },
    {
        id: "quick-sales",
        title: "Quick Sales Qualifier",
        description: "Direct and efficient to capture leads quickly. Good for high-traffic sites.",
        icon: Zap,
        recommended: false,
    },
    {
        id: "premium",
        title: "Premium Concierge",
        description: "Polite and elegant. Best for luxury or premium brands.",
        icon: Crown,
        recommended: false,
    },
];

export function Step3Personality({ onNext, onBack }: Step3Props) {
    const [selected, setSelected] = useState("friendly-sales");

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <div className="mb-6">
                <h2 className="text-lg font-medium text-slate-900">Select Chatbot Personality</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
                {personalities.map((p) => {
                    const isSelected = selected === p.id;
                    return (
                        <div
                            key={p.id}
                            onClick={() => setSelected(p.id)}
                            className={`relative cursor-pointer rounded-xl border p-6 transition-all ${isSelected
                                    ? "border-2 border-[#0B132B] bg-white shadow-sm"
                                    : "border-slate-200 bg-white hover:border-[#0B132B]"
                                }`}
                        >
                            {p.recommended && (
                                <span className="absolute -top-3 left-6 rounded-full bg-[#0B132B] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                                    Recommended
                                </span>
                            )}

                            <div
                                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${isSelected ? "bg-[#0B132B] text-white" : "bg-slate-50 text-slate-500"
                                    }`}
                            >
                                <p.icon className="h-6 w-6" />
                            </div>

                            <h3 className="mb-2 font-semibold text-slate-900">{p.title}</h3>
                            <p className="mb-4 text-sm text-slate-500">{p.description}</p>

                            {isSelected && (
                                <div className="flex items-center gap-2 text-sm font-medium text-[#0B132B]">
                                    <div className="h-2 w-2 rounded-full bg-[#0B132B]" />
                                    Selected
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                <button
                    onClick={onBack}
                    className="rounded-lg border border-slate-200 bg-white px-6 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                    ← Back
                </button>
                <button
                    onClick={onNext}
                    className="rounded-lg bg-[#0B132B] px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#1E293B]"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
