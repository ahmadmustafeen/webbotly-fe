'use client'

import { useRef, useEffect, useState } from "react";
import { X, Calendar, Loader2, Bot, ShieldAlert, Archive } from "lucide-react";
import { Chatbot, ChatSession, ChatMessage } from "./types";

interface ChatTranscriptProps {
    selectedSessionId: string | null;
    setSelectedSessionId: (id: string | null) => void;
    activeSession: ChatSession | undefined;
    activeChatbot: Chatbot | undefined;
    messages: ChatMessage[];
    loading: boolean;
    token?: string;
    isArchivePage?: boolean;
    onArchive?: (sessionId: string) => void;
    onUnarchive?: (sessionId: string) => void;
}

export default function ChatTranscript({
    selectedSessionId,
    setSelectedSessionId,
    activeSession,
    activeChatbot,
    messages,
    loading,
    token,
    isArchivePage = false,
    onArchive,
    onUnarchive,
}: ChatTranscriptProps) {
    const chatEndRef = useRef<HTMLDivElement | null>(null);
    const [archiving, setArchiving] = useState(false);
    const botTheme = activeChatbot?.theme;

    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, loading]);

    if (!selectedSessionId || !activeSession) return null;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const handleToggleArchive = async () => {
        if (!activeChatbot || archiving) return;
        setArchiving(true);
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
            
            const currentArchived: string[] = activeChatbot.theme?.archivedSessions || [];
            let updatedArchived: string[];
            
            if (isArchivePage) {
                // Remove from archived sessions
                updatedArchived = currentArchived.filter((id) => id !== activeSession._id);
            } else {
                // Add to archived sessions
                updatedArchived = [...currentArchived, activeSession._id];
            }

            const updatedTheme = {
                ...activeChatbot.theme,
                archivedSessions: updatedArchived,
            };

            const payload = {
                name: activeChatbot.name,
                personalityId: activeChatbot.personalityId,
                theme: updatedTheme,
                content: activeChatbot.content,
                initialMessage: activeChatbot.initialMessage,
            };

            const res = await fetch(`${apiUrl}/api/chatbot/edit/${activeChatbot._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const errData = await res.json().catch(() => ({}));
                throw new Error(errData.error || "Failed to update chatbot archive settings.");
            }

            // Successfully updated database, trigger callback and close drawer
            if (isArchivePage && onUnarchive) {
                onUnarchive(activeSession._id);
            } else if (!isArchivePage && onArchive) {
                onArchive(activeSession._id);
            }
            setSelectedSessionId(null);
        } catch (error) {
            console.error("Error toggling archive status:", error);
        } finally {
            setArchiving(false);
        }
    };

    const getBubbleRadius = (isUser: boolean) => {
        if (!botTheme) return isUser ? "rounded-2xl rounded-tr-sm" : "rounded-2xl rounded-tl-sm";
        switch (botTheme.bubbleStyle) {
            case "square": return "rounded-md";
            case "pill": return isUser ? "rounded-3xl rounded-tr-sm" : "rounded-3xl rounded-tl-sm";
            case "rounded":
            default: return isUser ? "rounded-2xl rounded-tr-sm" : "rounded-2xl rounded-tl-sm";
        }
    };

    const isDark = botTheme?.activeTheme === "dark";
    const isMinimal = botTheme?.activeTheme === "minimal";
    const isGradient = botTheme?.activeTheme === "gradient";
    const isBrand = botTheme?.activeTheme === "brand";
    const themeColor = botTheme?.themeColor || "#06b6d4";

    const headerStyle = isGradient
        ? { background: `linear-gradient(to right, ${themeColor}, #0891b2)`, color: "#ffffff" }
        : isMinimal
            ? { backgroundColor: "#ffffff", color: themeColor, borderBottom: `1px solid ${themeColor}22` }
            : { backgroundColor: themeColor, color: "#ffffff" };

    const chatBodyClass = isDark ? "bg-slate-900" : isBrand ? "bg-slate-50/50" : "bg-slate-50";

    const botBubbleStyle = isDark
        ? { backgroundColor: "#1e293b", color: "#f8fafc", borderColor: "#334155" }
        : { backgroundColor: "#ffffff", color: "#334155", borderColor: "#f1f5f9" };

    const userBubbleStyle = { backgroundColor: themeColor, color: "#ffffff" };

    return (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes drawerSlideIn {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                @keyframes overlayFadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .drawer-anim {
                    animation: drawerSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .overlay-anim {
                    animation: overlayFadeIn 0.25s ease-out forwards;
                }
            `}} />
            
            {/* Backdrop Overlay with blur */}
            <div 
                onClick={() => setSelectedSessionId(null)}
                className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity overlay-anim"
            />
            
            {/* Sliding Drawer Content */}
            <div className="relative w-full max-w-xl bg-white shadow-2xl h-full flex flex-col z-10 drawer-anim">
                {/* Drawer Header */}
                <div className="bg-white border-b border-slate-200 px-5 py-4 flex items-center justify-between shrink-0">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-base font-bold text-slate-900">
                                Visitor #{activeSession._id.slice(-6).toUpperCase()}
                            </h2>
                            {activeSession.dev && (
                                <span className="text-[9px] bg-amber-50 text-amber-600 border border-amber-200/50 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                    Dev Mode
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                            Chatbot: <span className="font-semibold text-slate-600">{activeChatbot ? activeChatbot.name : "Chatbot"}</span>
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        {activeChatbot && (
                            <button
                                onClick={handleToggleArchive}
                                disabled={archiving}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-all cursor-pointer disabled:opacity-50"
                            >
                                <Archive className="h-3.5 w-3.5" />
                                {archiving ? "Saving..." : isArchivePage ? "Unarchive" : "Archive"}
                            </button>
                        )}
                        <button
                            onClick={() => setSelectedSessionId(null)}
                            className="p-1.5 text-slate-400 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Simulated Widget Content Box */}
                <div className="flex-1 overflow-hidden p-4 md:p-6 bg-slate-50 flex flex-col justify-center items-center">
                    <div 
                        className={`w-full h-full flex flex-col rounded-2xl border shadow-sm overflow-hidden bg-white ${
                            isMinimal ? "border-2" : "border-slate-200"
                        }`}
                        style={isMinimal ? { borderColor: themeColor } : {}}
                    >
                        {/* Widget Header */}
                        <div className="flex items-center justify-between p-4 transition-all duration-300 shrink-0" style={headerStyle}>
                            <div className="flex items-center gap-3">
                                <div
                                    className="flex h-8 w-8 items-center justify-center text-sm font-bold transition-all duration-300 rounded-full"
                                    style={isMinimal ? { backgroundColor: themeColor, color: "#ffffff" } : { backgroundColor: "#ffffff", color: themeColor }}
                                >
                                    {(activeChatbot?.theme?.botName || activeChatbot?.name || "Webbotly").trim().slice(0, 1).toUpperCase()}
                                </div>
                                <div className="text-left">
                                    <h3 className="text-sm font-semibold">{activeChatbot?.theme?.botName || activeChatbot?.name || "Webbotly"}</h3>
                                    <p className={`text-[10px] ${isMinimal ? "opacity-80" : "text-white/80"}`}>Conversation Transcript</p>
                                </div>
                            </div>
                            <div className="text-[10px] opacity-75 font-semibold uppercase px-2 py-0.5 rounded border border-current/30">Preview</div>
                        </div>

                        {/* Widget Messages */}
                        <div className={`flex-1 overflow-y-auto p-4 flex flex-col gap-4 transition-colors duration-300 ${chatBodyClass}`} style={isBrand ? { backgroundColor: `${themeColor}05` } : {}}>
                            {loading ? (
                                <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                                    <Loader2 className="h-8 w-8 animate-spin mb-2 text-cyan-500" />
                                    <p className="text-xs">Loading transcript...</p>
                                </div>
                            ) : messages.length === 0 ? (
                                <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                                    <ShieldAlert className="h-8 w-8 mb-2 text-slate-300" />
                                    <p className="text-xs">No messages found in this session.</p>
                                </div>
                            ) : (
                                messages.map((item, index) => (
                                    item.role === 'assistant' ? (
                                        <div key={item._id || index} className="flex items-start gap-2 max-w-[85%]">
                                            <div
                                                className="flex h-6 w-6 shrink-0 items-center justify-center text-[10px] font-bold mt-1 transition-all duration-300 rounded-full"
                                                style={isDark ? { backgroundColor: "#334155", color: "#cbd5e1" } : { backgroundColor: "#e2e8f0", color: "#475569" }}
                                            >
                                                {(activeChatbot?.theme?.botName || activeChatbot?.name || "Webbotly").trim().slice(0, 1).toUpperCase()}
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <div className={`p-3 text-sm shadow-sm border whitespace-pre-line text-left transition-all duration-300 ${getBubbleRadius(false)}`} style={botBubbleStyle}>
                                                    {item.content}
                                                </div>
                                                <span className="text-[9px] text-slate-400 pl-1 font-medium">{formatDate(item.createdAt)}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div key={item._id || index} className="flex items-start justify-end gap-2 w-full font-sans">
                                            <div className="flex flex-col items-end gap-0.5 max-w-[85%]">
                                                <div className={`p-3 text-sm shadow-sm text-left transition-all duration-300 ${getBubbleRadius(true)}`} style={userBubbleStyle}>
                                                    {item.content}
                                                </div>
                                                <span className="text-[9px] text-slate-400 pr-1 font-medium">{formatDate(item.createdAt)}</span>
                                            </div>
                                        </div>
                                    )
                                ))
                            )}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Read Only Footer */}
                        <div className="bg-slate-50 border-t border-slate-100 p-3.5 text-center text-xs text-slate-500 font-medium shrink-0 flex items-center justify-center gap-1.5">
                            <Bot className="h-4 w-4 text-slate-400" />
                            This is a read-only archive of the live conversation.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
