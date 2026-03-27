import { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";

interface ChatbotPreviewProps {
    activeTheme: string;
    themeColor: string;
    avatarStyle: string;
    bubbleStyle: string;
    welcomeMessage: string;
    botName?: string;
}

export function ChatbotPreview({
    activeTheme,
    themeColor,
    avatarStyle,
    bubbleStyle,
    welcomeMessage,
    botName,
}: ChatbotPreviewProps) {
    const getAvatarRadius = () => {
        switch (avatarStyle) {
            case "square":
                return "rounded-none";
            case "rounded":
                return "rounded-lg";
            case "circle":
            default:
                return "rounded-full";
        }
    };

    const getBubbleRadius = (isUser: boolean) => {
        switch (bubbleStyle) {
            case "square":
                return "rounded-md";
            case "pill":
                return isUser ? "rounded-3xl rounded-tr-sm" : "rounded-3xl rounded-tl-sm";
            case "rounded":
            default:
                return isUser ? "rounded-2xl rounded-tr-sm" : "rounded-2xl rounded-tl-sm";
        }
    };

    const avatarClass = getAvatarRadius();

    const isDark = activeTheme === "dark";
    const isMinimal = activeTheme === "minimal";
    const isGradient = activeTheme === "gradient";
    const isBrand = activeTheme === "brand";

    const headerStyle = isGradient
        ? { background: `linear-gradient(to right, ${themeColor}, #06b6d4)`, color: "#ffffff" }
        : isMinimal
            ? { backgroundColor: "#ffffff", color: themeColor, borderBottom: `1px solid ${themeColor}33` }
            : { backgroundColor: themeColor, color: "#ffffff" };

    const chatBodyClass = isDark ? "bg-slate-900" : isBrand ? "bg-slate-50/50" : "bg-slate-50";

    const botBubbleStyle = isDark
        ? { backgroundColor: "#1e293b", color: "#f8fafc", borderColor: "#334155" }
        : { backgroundColor: "#ffffff", color: "#334155", borderColor: "#f1f5f9" };

    const userBubbleStyle = { backgroundColor: themeColor, color: "#ffffff" };

    const brandBgStyle = isBrand ? { backgroundColor: `${themeColor}0a` } : {};

    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) {
        return (
            <div className="sticky top-6 flex w-full justify-end lg:justify-center">
                <button
                    onClick={() => setIsOpen(true)}
                    className="flex h-16 w-16 items-center justify-center rounded-full text-white shadow-2xl transition-all duration-300 hover:scale-110"
                    style={{ backgroundColor: themeColor }}
                >
                    <MessageSquare className="h-7 w-7" />
                </button>
            </div>
        );
    }

    return (
        <div
            className={`sticky top-6 flex w-full max-w-sm flex-col overflow-hidden rounded-2xl shadow-xl transition-all duration-300 animate-in fade-in zoom-in slide-in-from-bottom-5 ${isMinimal ? "border-2" : "border"}`}
            style={isMinimal ? { borderColor: themeColor } : { borderColor: "#e2e8f0" }}
        >
            
            <div
                className="flex items-center justify-between p-4 transition-all duration-300"
                style={headerStyle}
            >
                <div className="flex items-center gap-3">
                    <div
                        className={`flex h-8 w-8 items-center justify-center text-sm font-bold transition-all duration-300 ${avatarClass}`}
                        style={isMinimal ? { backgroundColor: themeColor, color: "#ffffff" } : { backgroundColor: "#ffffff", color: themeColor }}
                    >
                        W
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold">
                            {botName || "Webbotly"}
                        </h3>
                        <p className={`text-xs ${isMinimal ? "opacity-80" : "text-white/80"}`}>Online</p>
                    </div>
                </div>
                <button
                    onClick={() => setIsOpen(false)}
                    className={`hover:opacity-100 ${isMinimal ? "opacity-60" : "text-white/80 hover:text-white"}`}
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            
            <div
                className={`flex h-80 flex-col gap-4 overflow-y-auto p-4 transition-colors duration-300 ${chatBodyClass}`}
                style={brandBgStyle}
            >
                {/* bot message */}
                <div className="flex items-start gap-2 border-none">
                    <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold mt-1 transition-all duration-300 ${avatarClass}`}
                        style={isDark ? { backgroundColor: "#334155", color: "#cbd5e1" } : { backgroundColor: "#e2e8f0", color: "#475569" }}
                    >
                        {(botName || "Webbotly").trim().slice(0, 1).toUpperCase()}
                    </div>
                    <div
                        className={`p-3 text-sm shadow-sm border whitespace-pre-line transition-all duration-300 ${getBubbleRadius(false)}`}
                        style={botBubbleStyle}
                    >
                        {welcomeMessage || "Hello! How can I help you today?"}
                    </div>
                </div>

                {/* user message */}
                <div className="flex items-start justify-end gap-2">
                    <div
                        className={`p-3 text-sm shadow-sm max-w-[85%] transition-all duration-300 ${getBubbleRadius(true)}`}
                        style={userBubbleStyle}
                    >
                        I'd like to know more about your services
                    </div>
                </div>

                {/* bot message */}
                <div className="flex items-start gap-2">
                    <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold mt-1 transition-all duration-300 ${avatarClass}`}
                        style={isDark ? { backgroundColor: "#334155", color: "#cbd5e1" } : { backgroundColor: "#e2e8f0", color: "#475569" }}
                    >
                        W
                    </div>
                    <div
                        className={`p-3 text-sm shadow-sm border transition-all duration-300 ${getBubbleRadius(false)}`}
                        style={botBubbleStyle}
                    >
                        I'd be happy to help! What would you like to know?
                    </div>
                </div>
            </div>

            {/* input area */}
            <div
                className={`border-t p-3 transition-colors duration-300 ${isDark ? "border-slate-800 bg-slate-900" : "border-slate-100 bg-white"}`}
            >
                <div className="relative flex items-center">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        className={`w-full rounded-full border py-2.5 pl-4 pr-12 text-sm outline-none transition-all duration-300 focus:ring-1 ${isDark
                            ? "border-slate-700 bg-slate-800 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-cyan-500"
                            : "border-slate-200 bg-slate-50 text-slate-900 focus:border-cyan-500 focus:ring-cyan-500"
                            }`}
                    />
                    <button
                        className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors duration-300"
                        style={{ backgroundColor: themeColor }}
                    >
                        <Send className="h-4 w-4 ml-[-2px] mt-[1px]" />
                    </button>
                </div>
            </div>
        </div>
    );
}
