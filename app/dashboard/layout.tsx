"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "./components/sidebar";
import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const checkLimits = async () => {
            if (typeof window === "undefined") return;
            const getCookie = (name: string) => {
                const value = `; ${document.cookie}`;
                const parts = value.split(`; ${name}=`);
                if (parts.length === 2) return parts.pop()?.split(';').shift() || '';
                return '';
            };

            const token = getCookie("accessToken");
            if (!token) return;

            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

                // 1. Fetch Chatbots
                const botsRes = await fetch(`${apiUrl}/api/chatbot/all`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (!botsRes.ok) return;
                const botsData = await botsRes.json();
                const chatbots = botsData.chatbots || [];

                // 2. Fetch Sessions
                const sessionsRes = await fetch(`${apiUrl}/api/chatbotMessage/history`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (!sessionsRes.ok) return;
                const sessionsData = await sessionsRes.json();
                const sessions = Array.isArray(sessionsData) ? sessionsData : [];

                const totalSessionsCount = sessions.length;
                const limitReached = totalSessionsCount >= 100;

                // 3. Sync chatbots' themes with current plan details
                for (const bot of chatbots) {
                    const botTheme = bot.theme || {};
                    const currentLimitReached = botTheme.planLimitReached || false;
                    const currentSessionsCount = botTheme.planSessionsCount || 0;
                    const currentAllowedSessions = botTheme.planAllowedSessions || 100;

                    if (
                        currentLimitReached !== limitReached ||
                        currentSessionsCount !== totalSessionsCount ||
                        currentAllowedSessions !== 100
                    ) {
                        const updatedTheme = {
                            ...botTheme,
                            planLimitReached: limitReached,
                            planSessionsCount: totalSessionsCount,
                            planAllowedSessions: 100,
                        };

                        const payload = {
                            name: bot.name,
                            personalityId: bot.personalityId,
                            theme: updatedTheme,
                            content: bot.content,
                            initialMessage: bot.initialMessage,
                        };

                        await fetch(`${apiUrl}/api/chatbot/edit/${bot._id}`, {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify(payload),
                        });
                    }
                }
            } catch (error) {
                console.error("Error in restriction limit checker:", error);
            }
        };

        checkLimits();
    }, [pathname]);

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900">
            <Analytics />
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                isCollapsed={isCollapsed}
                onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
            />

            <div className="flex flex-1 flex-col overflow-hidden">
                <header className="flex h-16 shrink-0 items-center gap-x-4 border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 p-2.5 text-slate-700 lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <span className="sr-only">Open sidebar</span>
                        <Menu className="h-6 w-6" aria-hidden="true" />
                    </button>
                    <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                        <div className="flex flex-1 items-center">
                            <span className="text-xl font-semibold">Webbotly</span>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
