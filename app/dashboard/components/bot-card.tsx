import { Bot, MessageSquare, Users, MoreVertical } from "lucide-react";
import Link from "next/link";

interface BotCardProps {
    name: string;
    description: string;
    messages: number;
    users: number;
    status: "Active" | "Inactive";
}

export function BotCard({ name, description, messages, users, status }: BotCardProps) {
    return (
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F8FAFC]">
                        <Bot className="h-5 w-5 text-slate-600" />
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                        <MoreVertical className="h-5 w-5" />
                    </button>
                </div>

                <h3 className="mb-1 text-lg font-semibold text-slate-900">{name}</h3>
                <p className="mb-6 text-sm text-slate-500 line-clamp-2">{description}</p>

                <div className="mb-6 flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                        <MessageSquare className="h-4 w-4" />
                        <span>{messages}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" />
                        <span>{users}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${status === "Active"
                            ? "bg-teal-500/10 text-teal-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                >
                    {status}
                </span>
                <button className="rounded-lg bg-[#0B132B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E293B]">
                    View Stats
                </button>
            </div>
        </div>
    );
}
