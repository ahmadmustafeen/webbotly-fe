'use client'
import { Search, ChevronDown } from "lucide-react";
import { BotCard } from "../dashboard/components/bot-card";
import { AddBotCard } from "../dashboard/components/add-bot-card";
import { CopyBlock } from 'react-code-blocks';

import { useEffect, useState } from "react";


export default function ChatbotsPage({ token }: { token?: string }) {
    const [chatbots, setChatbots] = useState([]);
    const [integrateId, setIntegrateId] = useState('')


    const fetchChatbots = async () => {
        try {
            const endpoint = "/api/chatbot/all";
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${endpoint}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });

            const data = await res.json()
            setChatbots(data.chatbots)

        } catch (e) {

        } finally {

        }
    }

    useEffect(() => {
        fetchChatbots()
    }, [])

    const toggleModal = (id: string) => {
        setIntegrateId(id)
    }


    return (
        <div className="p-6 md:p-8 lg:p-10">
            {integrateId ? <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="relative w-[95%] max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">

                    <button
                        onClick={() => setIntegrateId('')}
                        className="absolute cursor-pointer top-4 right-4 text-gray-400 hover:text-black text-lg"
                    >
                        ✕
                    </button>

                    {/* Header */}
                    <h2 className="text-xl md:text-2xl font-semibold mb-2">
                        Add chatbot to your website
                    </h2>

                    <p className="text-sm text-gray-600 mb-6">
                        Copy and paste this code into your website before the closing{" "}
                        <code>&lt;/body&gt;</code> tag.
                    </p>

                    {/* Code Block */}
                    <div className="rounded-lg overflow-hidden border">
                        <CopyBlock
                            text={`<script>
  (function() {
    var iframe = document.createElement('iframe');
    iframe.src = "${process.env.NEXT_PUBLIC_IFRAME_SRC}?chatbotId=${integrateId}";
    iframe.style.position = 'fixed';
    iframe.style.bottom = '0';
    iframe.style.right = '0';
    iframe.style.width = '350px';
    iframe.style.height = '150px';
    iframe.style.border = 'none';
    iframe.style.zIndex = '999999';
    iframe.style.transition = 'all 0.3s ease';
    iframe.id = 'webbotly-chat-iframe';
    document.body.appendChild(iframe);

    window.addEventListener('message', function(e) {
      if (e.data && e.data.type === 'webbotly-chat') {
        if (e.data.isOpen) {
          iframe.style.width = '424px';
          iframe.style.height = '482px';
        } else {
          iframe.style.width = '350px';
          iframe.style.height = '150px';
        }
      }
    });
  })();
</script>`}
                            language="html"
                            showLineNumbers={false}
                            wrapLongLines
                        />
                    </div>

                    {/* Footer Tip */}
                    <div className="mt-4 text-xs text-gray-500">
                        💡 You can adjust width and height based on your design.
                    </div>

                </div>
            </div> : null}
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
                {chatbots.map((bot: { _id: string, name: string }) => (
                    <BotCard key={bot._id} {...bot} toggleModal={toggleModal} />
                ))}
            </div>
        </div>
    );
}
