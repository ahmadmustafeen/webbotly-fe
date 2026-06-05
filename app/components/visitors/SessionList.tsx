'use client'

import { Search, ChevronDown, MessageSquare, Clock, Loader2,} from "lucide-react";
import { Chatbot, ChatSession } from "./types";

interface SessionListProps {
    sessions: ChatSession[];
    chatbots: Chatbot[];
    selectedSessionId: string | null;
    setSelectedSessionId: (id: string | null) => void;
    loading: boolean;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedChatbotId: string;
    setSelectedChatbotId: (id: string) => void;
}

export default function SessionList({
    sessions,
    chatbots,
    selectedSessionId,
    setSelectedSessionId,
    loading,
    searchQuery,
    setSearchQuery,
    selectedChatbotId,
    setSelectedChatbotId,
}: SessionListProps) {
    
    const getChatbotInfo = (chatbotId: string) => chatbots.find((bot) => bot._id === chatbotId);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const filteredSessions = sessions.filter((session) => {
        
        const sessionBotId = (session.chatbotId && typeof session.chatbotId === 'object')
            ? (session.chatbotId as any)._id?.toString() || (session.chatbotId as any).toString()
            : session.chatbotId?.toString();

        if (selectedChatbotId !== "all" && sessionBotId !== selectedChatbotId) {
            return false;
        }

        if (searchQuery.trim() !== "") {
            const cleanQuery = searchQuery.toLowerCase();
            const botInfo = getChatbotInfo(session.chatbotId);
            const botName = botInfo ? botInfo.name.toLowerCase() : "";
            const shortId = session._id.slice(-6).toLowerCase();
            const dateStr = formatDate(session.createdAt).toLowerCase();
            
            return shortId.includes(cleanQuery) || botName.includes(cleanQuery) || dateStr.includes(cleanQuery);
        }
        return true;
    });

    return (
        <div className="w-full flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            
            <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                        <Search className="h-4 w-4" />
                    </span>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search visitor ID or chatbot name..."
                        className="block w-full py-2 pl-9 pr-3 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500 focus:bg-white focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                </div>

                <div className="relative min-w-[180px]">
                    <select
                        value={selectedChatbotId}
                        onChange={(e) => setSelectedChatbotId(e.target.value)}
                        className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-10 text-sm text-slate-700 outline-none hover:border-slate-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    >
                        <option value="all">All Chatbots</option>
                        {chatbots.map((bot) => (
                            <option key={bot._id} value={bot._id}>{bot.name}</option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                        <ChevronDown className="h-4 w-4" />
                    </div>
                </div>
            </div>

           
            <div className="flex-1 overflow-x-auto">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <Loader2 className="h-8 w-8 animate-spin mb-2 text-cyan-500" />
                        <p className="text-sm">Loading sessions...</p>
                    </div>
                ) : filteredSessions.length === 0 ? (
                    <div className="py-20 text-center text-slate-400">
                        <MessageSquare className="h-10 w-10 mx-auto mb-3 opacity-40 text-slate-500" />
                        <p className="text-base font-semibold text-slate-700">No sessions found</p>
                        <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search.</p>
                    </div>
                ) : (
                    <table className="w-full min-w-[600px] border-collapse text-left text-sm text-slate-500">
                        <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
                            <tr>
                                <th scope="col" className="px-6 py-4">Visitor</th>
                                <th scope="col" className="px-6 py-4">Chatbot</th>
                                <th scope="col" className="px-6 py-4">Messages</th>
                                <th scope="col" className="px-6 py-4">Started At</th>
                                <th scope="col" className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            {filteredSessions.map((session) => {
                                const botInfo = getChatbotInfo(session.chatbotId);
                                return (
                                    <tr key={session._id} className="hover:bg-slate-50/70 transition-all">
                                        <td className="px-6 py-4 font-semibold text-slate-900">
                                            <div className="flex items-center gap-2">
                                                <span>Visitor #{session._id.slice(-6).toUpperCase()}</span>
                                                {session.dev && (
                                                    <span className="text-[9px] bg-amber-50 text-amber-600 border border-amber-200/50 px-1 py-0.5 rounded font-bold uppercase tracking-wider">
                                                        Dev
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
                                                {botInfo ? botInfo.name : "Chatbot"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-cyan-800">
                                                {session.messageCount || 0} messages
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 text-xs">
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-3.5 w-3.5 text-slate-400" />
                                                {formatDate(session.createdAt)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => setSelectedSessionId(session._id)}
                                                className="inline-flex items-center text-xs font-semibold text-cyan-600 hover:text-cyan-800 transition-colors cursor-pointer"
                                            >
                                                View Transcript →
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
