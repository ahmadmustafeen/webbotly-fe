import { Search, ChevronDown } from "lucide-react";
import { BotCard } from "../components/bot-card";
import { AddBotCard } from "../components/add-bot-card";

const dummyChatbots = [
    {
        id: 1,
        name: "Customer Support Bot",
        description: "Handles customer inquiries and support tickets",
        messages: 1247,
        users: 3891,
        status: "Active" as const,
    },
    {
        id: 2,
        name: "Sales Assistant",
        description: "Helps customers with product recommendations",
        messages: 892,
        users: 2156,
        status: "Active" as const,
    },
    {
        id: 3,
        name: "FAQ Bot",
        description: "Answers frequently asked questions",
        messages: 456,
        users: 1023,
        status: "Inactive" as const,
    },
    {
        id: 4,
        name: "Lead Generation Bot",
        description: "Collects leads and qualifies prospects",
        messages: 678,
        users: 1534,
        status: "Active" as const,
    },
];

export default function ChatbotsPage() {
    return (
        <div className="p-6 md:p-8 lg:p-10">
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-slate-900">My Chatbots</h1>
                <p className="mt-1 text-sm text-slate-500">
                    Manage all your chatbots in one place
                </p>
            </div>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-2xl text-slate-400 focus-within:text-slate-600">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-4 w-4" />
                    </div>
                    <input
                        type="text"
                        className="block w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        placeholder="Search chatbots..."
                    />
                </div>
                <div className="relative">
                    <select className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-4 pr-10 text-sm text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AddBotCard />
                {dummyChatbots.map((bot) => (
                    <BotCard key={bot.id} {...bot} />
                ))}
            </div>
        </div>
    );
}
