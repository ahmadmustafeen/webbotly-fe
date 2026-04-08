'use client'
import { Bot, MessageSquare, Users, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";

interface BotCardProps {
    name: string;
    _id: string
}

export function BotCard({ name, _id }: BotCardProps) {
    const router = useRouter();
    return (
        <div
            onClick={() => router.push(`chatbots/create?id=${_id}`)}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md" >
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

            </div>

            <div className="flex items-center justify-between mt-auto">
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${status === "Active"
                        ? "bg-teal-500/10 text-teal-600"
                        : "bg-slate-100 text-slate-500"
                        }`}
                >
                    Active
                </span>
                <button className="rounded-lg bg-[#0B132B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E293B]">
                    View Stats
                </button>
            </div>
        </div>
    );
}
