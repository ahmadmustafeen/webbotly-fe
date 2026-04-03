import { useState } from "react";
import { Sun, Moon, Palette, Zap, Type } from "lucide-react";

interface Step4Props {
    onNext: () => void;
    onBack: () => void;
    activeTheme: string;
    setActiveTheme: (theme: string) => void;
    themeColor: string;
    setThemeColor: (color: string) => void;
    avatarStyle: string;
    setAvatarStyle: (style: string) => void;
    bubbleStyle: string;
    setBubbleStyle: (style: string) => void;
    position: string;
    setPosition: (pos: string) => void;
}

const themeOptions = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "brand", label: "Brand Color", icon: Palette },
    { id: "gradient", label: "Gradient", icon: Zap },
    { id: "minimal", label: "Minimal", icon: Type },
];

export function Step4Theme({
    onNext,
    onBack,
    activeTheme,
    setActiveTheme,
    themeColor,
    setThemeColor,
    avatarStyle,
    setAvatarStyle,
    bubbleStyle,
    setBubbleStyle,
    position,
    setPosition,
}: Step4Props) {

    return (
        <>
            <div className="mb-5 flex items-center justify-between pt-6 border-t border-slate-200">
                <button
                    onClick={onBack}
                    className="rounded-lg border cursor-pointer border-slate-200 bg-white px-6 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                    ← Back
                </button>
                <button
                    onClick={onNext}
                    className="rounded-lg bg-[#0B132B] cursor-pointer px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#1E293B]"
                >
                    Continue
                </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="mb-8">
                    <h2 className="mb-4 text-lg font-medium text-slate-900">Select Theme</h2>
                    <div className="flex border-b border-slate-200">
                        {themeOptions.map((theme) => {
                            const isActive = activeTheme === theme.id;
                            return (
                                <button
                                    key={theme.id}
                                    onClick={() => setActiveTheme(theme.id)}
                                    className={`flex flex-1 flex-col items-center justify-center gap-2 border-t-2 pb-4 pt-4 transition-colors ${isActive
                                        ? "border-[#0B132B] text-[#0B132B]"
                                        : "border-transparent text-slate-400 hover:text-slate-600"
                                        }`}
                                >
                                    <theme.icon className="h-5 w-5" />
                                    <span className="text-sm font-medium">{theme.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mb-8 space-y-6">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900">Primary Color</label>
                        <div className="flex items-center gap-3">
                            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded border border-slate-200">
                                <input
                                    type="color"
                                    value={themeColor}
                                    onChange={(e) => setThemeColor(e.target.value)}
                                    className="absolute -inset-2 h-14 w-14 cursor-pointer border-0 p-0"
                                />
                            </div>
                            <input
                                type="text"
                                value={themeColor}
                                onChange={(e) => setThemeColor(e.target.value)}
                                className="block w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900">Chat Position</label>
                        <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                            <button
                                onClick={() => setPosition("right")}
                                className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${position === "right" ? "bg-white text-[#0B132B] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                Bottom Right
                            </button>
                            <button
                                onClick={() => setPosition("left")}
                                className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${position === "left" ? "bg-white text-[#0B132B] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                Bottom Left
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900">Avatar Style</label>
                        <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                            {["circle", "rounded", "square"].map((style) => (
                                <button
                                    key={style}
                                    onClick={() => setAvatarStyle(style)}
                                    className={`flex-1 rounded-md py-2 text-sm font-medium capitalize transition-colors ${avatarStyle === style ? "bg-white text-[#0B132B] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                        }`}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900">Bubble Style</label>
                        <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                            {["rounded", "square", "pill"].map((style) => (
                                <button
                                    key={style}
                                    onClick={() => setBubbleStyle(style)}
                                    className={`flex-1 rounded-md py-2 text-sm font-medium capitalize transition-colors ${bubbleStyle === style ? "bg-white text-[#0B132B] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                        }`}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </>

    );
}
