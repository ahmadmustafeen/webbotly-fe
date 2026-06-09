'use client'

import { useEffect, useState } from "react";
import { CreditCard} from "lucide-react";

export default function SubscriptionPage({ token }: { token?: string }) {
    const [sessionsCount, setSessionsCount] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchSessions = async () => {
        setLoading(true);
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
            const res = await fetch(`${apiUrl}/api/chatbotMessage/history`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });
            if (res.ok) {
                const data = await res.json();
                setSessionsCount(Array.isArray(data) ? data.length : 0);
            }
        } catch (error) {
            console.error("Error fetching subscription details:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSessions();
    }, [token]);

    const limit = 100;
    const percentage = Math.min((sessionsCount / limit) * 100, 100);
    const limitReached = sessionsCount >= limit;


    return (
      <div className="p-6 md:p-8 lg:p-10 flex flex-col min-h-screen bg-slate-50 gap-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-blue-600" />
            Subscription & Limits
          </h1>
          <p className="text-sm text-slate-500">
            Manage your plan usage, subscription tier, and upgrade details.
          </p>
        </div>

        {/* current usage card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 md:p-8 flex flex-col md:flex-row gap-8 justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/40 rounded-full blur-3xl z-0 pointer-events-none" />

          <div className="flex-1 w-full flex flex-col gap-4 z-10">
            <div className="flex items-center gap-2.5">
              <span className="inline-block text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-600 rounded-md">
                Active Plan
              </span>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    limitReached
                      ? 'bg-amber-500 animate-pulse'
                      : 'bg-emerald-500 animate-pulse'
                  }`}
                />
                {limitReached ? 'Limit Reached' : 'Free Trial Plan'}
              </div>
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Free Trial Plan
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed max-w-md">
              Your account is on the Free Plan. Upgrade to access more sessions
              and keep your chatbot running.{' '}
            </p>
          </div>

          <div className="w-full md:w-80 flex flex-col gap-3 z-10 shrink-0">
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-semibold text-slate-700">
                Chat Sessions Usage
              </span>
              <span className="text-lg font-bold text-slate-900">
                {loading ? '...' : `${sessionsCount} / ${limit}`}
              </span>
            </div>

            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-out ${
                  limitReached
                    ? 'bg-linear-to-r from-rose-500 to-red-600'
                    : 'bg-linear-to-r from-cyan-500 via-blue-500 to-indigo-600'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>

            <span className="text-xs text-slate-400 font-medium">
              {limitReached
                ? 'Chatbots will not render until plan is upgraded'
                : `${limit - sessionsCount} sessions remaining`}
            </span>
          </div>
        </div>

        {/* premium pricing plans */}

        {/* <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-amber-500" />
                        Available Upgrades
                    </h3>
                    <p className="text-xs text-slate-400">
                        Choose a pricing tier that grows with your audience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pricingPlans.map((plan) => (
                        <div 
                            key={plan.name}
                            className={`relative rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
                                plan.highlighted 
                                    ? "bg-slate-900 border-slate-800 text-white shadow-lg shadow-slate-900/10" 
                                    : "bg-white border-slate-200 text-slate-900"
                            }`}
                        >
                            {plan.badge && (
                                <span className="absolute -top-3 right-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                                    {plan.badge}
                                </span>
                            )}
                            
                            <div className="flex flex-col gap-4">
                                <div>
                                    <h4 className={`text-base font-bold tracking-tight ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                                        {plan.name}
                                    </h4>
                                    <p className={`text-xs mt-1 ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                                        {plan.sessions}
                                    </p>
                                </div>

                                <div className="flex items-baseline gap-1 mt-1">
                                    <span className="text-3xl font-extrabold">{plan.price}</span>
                                    <span className={`text-xs ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>/month</span>
                                </div>

                                <ul className="flex flex-col gap-2.5 mt-4">
                                    {plan.features.map((feat) => (
                                        <li key={feat} className="flex items-start gap-2 text-xs">
                                            <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${plan.highlighted ? "text-cyan-400" : "text-blue-500"}`} />
                                            <span className={plan.highlighted ? "text-slate-300" : "text-slate-600"}>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button 
                                className={`w-full mt-6 py-2 px-4 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                                    plan.highlighted 
                                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-xs" 
                                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                                }`}
                            >
                                <Zap className="h-3.5 w-3.5" />
                                Upgrade Plan
                                <ArrowRight className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </div> */}
      </div>
    );
}
