import Link from "next/link";
import { Plus } from "lucide-react";

export function AddBotCard() {
    return (
        <Link
            href="/dashboard/chatbots/create"
            className="group flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-cyan-500 hover:bg-slate-50 min-h-[260px]"
        >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors group-hover:bg-cyan-50 group-hover:text-cyan-600">
                <Plus className="h-6 w-6" />
            </div>
            <h3 className="mb-1 font-semibold text-slate-900">Add New Chatbot</h3>
            <p className="text-center text-sm text-slate-500">
                Create a new bot to engage with your visitors
            </p>
        </Link>
    );
}
