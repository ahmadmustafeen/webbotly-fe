'use client'
import { Bot, MessageSquare, Users, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface BotCardProps {
    name: string;
    _id: string;
    toggleModal: (id: string) => void

}

export function BotCard({ name, _id, toggleModal }: BotCardProps) {
    const router = useRouter();

    return (
        <div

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
                <button className="cursor-pointer rounded-lg text-[#0B132B] border border-[#0B132B] px-4 py-2 text-sm font-medium bg-white transition-colors hover:bg-[#1E293B] hover:text-white"
                    onClick={() => toggleModal(_id)}
                >
                    Integrate
                </button>
                <button className="cursor-pointer rounded-lg bg-[#0B132B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E293B]"
                    onClick={() => router.push(`chatbots/create?id=${_id}`)}
                >
                    Edit
                </button>
            </div>
        </div>
    );
}
