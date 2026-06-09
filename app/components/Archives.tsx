'use client'

import { useEffect, useState } from "react";
import { Chatbot, ChatSession, ChatMessage } from "./visitors/types";
import SessionList from "./visitors/SessionList";
import ChatTranscript from "./visitors/ChatTranscript";

export default function ArchivesPage({ token }: { token?: string }) {
    const [chatbots, setChatbots] = useState<Chatbot[]>([]);
    const [sessions, setSessions] = useState<ChatSession[]>([]);
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    
    const [loadingSessions, setLoadingSessions] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedChatbotId, setSelectedChatbotId] = useState("all");

    // Fetch chatbots and sessions
    const fetchData = async () => {
        setLoadingSessions(true);
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
            
            // 1. Fetch Chatbots
            const botsRes = await fetch(`${apiUrl}/api/chatbot/all`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });
            const botsData = await botsRes.json();
            setChatbots(botsData.chatbots || []);

            // 2. Fetch Sessions
            const sessionsRes = await fetch(`${apiUrl}/api/chatbotMessage/history`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });
            const sessionsData = await sessionsRes.json();
            setSessions(Array.isArray(sessionsData) ? sessionsData : []);
        } catch (error) {
            console.error("Error fetching archives data:", error);
        } finally {
            setLoadingSessions(false);
        }
    };

    // Fetch messages for a selected session
    const fetchSessionMessages = async (sessionId: string) => {
        setLoadingMessages(true);
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
            const res = await fetch(`${apiUrl}/api/chatbotMessage/history`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ sessionId }),
            });
            const data = await res.json();
            setMessages(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching messages:", error);
        } finally {
            setLoadingMessages(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [token]);

    useEffect(() => {
        if (selectedSessionId) {
            fetchSessionMessages(selectedSessionId);
        } else {
            setMessages([]);
        }
    }, [selectedSessionId]);

    const activeSession = sessions.find((s) => s._id === selectedSessionId);
    const activeChatbot = activeSession ? chatbots.find((bot) => bot._id === activeSession.chatbotId) : undefined;

    // Filter only archived sessions
    const archivedSessionIds = new Set(
        chatbots.flatMap((bot) => bot.theme?.archivedSessions || [])
    );
    const archivedSessions = sessions.filter((s) => archivedSessionIds.has(s._id));

    return (
        <div className="p-6 md:p-8 lg:p-10 flex flex-col min-h-screen bg-slate-50 gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-semibold text-slate-900">Archived Sessions</h1>
                <p className="text-sm text-slate-500">
                    Review and inspect archived conversation history of your chatbots.
                </p>
            </div>
            
            <SessionList
                sessions={archivedSessions}
                chatbots={chatbots}
                selectedSessionId={selectedSessionId}
                setSelectedSessionId={setSelectedSessionId}
                loading={loadingSessions}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedChatbotId={selectedChatbotId}
                setSelectedChatbotId={setSelectedChatbotId}
            />
            
            <ChatTranscript
                selectedSessionId={selectedSessionId}
                setSelectedSessionId={setSelectedSessionId}
                activeSession={activeSession}
                activeChatbot={activeChatbot}
                messages={messages}
                loading={loadingMessages}
                token={token}
                isArchivePage={true}
                onUnarchive={(unarchivedSessionId) => {
                    setChatbots((prev) =>
                        prev.map((bot) => {
                            if (bot._id === activeChatbot?._id) {
                                const currentArchived = bot.theme?.archivedSessions || [];
                                return {
                                    ...bot,
                                    theme: {
                                        ...bot.theme,
                                        archivedSessions: currentArchived.filter((id) => id !== unarchivedSessionId),
                                    },
                                };
                            }
                            return bot;
                        })
                    );
                }}
            />
        </div>
    );
}
