"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Bot,
    Users,
    Archive,
    BarChart2,
    CreditCard,
    HelpCircle,
    Bell,
    LogOut,
    X,
    Menu
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

const navItems = [
    { name: "Chatbots", href: "/dashboard/chatbots", icon: Bot },
    { name: "Visitors", href: "/dashboard/visitors", icon: Users },
    { name: "Archives", href: "/dashboard/archives", icon: Archive },
    { name: "Reports", href: "/dashboard/reports", icon: BarChart2 },
    { name: "Subscription", href: "/dashboard/subscription", icon: CreditCard },
    { name: "Help", href: "/dashboard/help", icon: HelpCircle },
    { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
];

export function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/logout`, {
                method: "POST",
                credentials: "include"
            });
            document.cookie = "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
            router.push("/sign-in");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <div
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                onClick={onClose}
            />

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-black text-slate-300 transition-all duration-300 ease-in-out lg:static lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    } ${isCollapsed ? "w-20" : "w-64"}`}
            >
                <div className="flex h-16 shrink-0 items-center px-6 transition-all duration-300 relative">
                    {!isCollapsed && (
                        <Link href="/dashboard/chatbots" className="text-xl font-semibold text-white truncate">
                            <Image src={'/images/src/title-without-logo.png'} width={170} height={200} alt="logo"/>
                        </Link>
                    )}

                    <button onClick={onClose} className="lg:hidden text-white hover:text-white absolute right-4">
                        <X size={20} />
                    </button>

                    <button
                        onClick={onToggleCollapse}
                        className={`hidden lg:flex text-white hover:text-white transition-transform duration-300 hover:scale-110 ${isCollapsed ? "w-full justify-center" : "absolute right-4"
                            }`}
                    >
                        {isCollapsed ? <Menu size={24} /> : <X size={20} />}
                    </button>
                </div>

                <nav className="flex-1 space-y-2 px-3 py-4 overflow-y-auto overflow-x-hidden">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                title={isCollapsed ? item.name : undefined}
                                className={`group flex items-center rounded-md py-3 text-sm font-medium transition-all duration-300 ${isCollapsed ? "justify-center px-0" : "px-3"
                                    } ${isActive
                                        ? "bg-[#1E293B] text-white"
                                        : "text-white hover:bg-[#1E293B] hover:text-white"
                                    }`}
                            >
                                <item.icon
                                    className={`h-5 w-5 shrink-0 transition-colors duration-300 ${isActive ? "text-[#0754ff]" : "text-white group-hover:text-white"
                                        } ${!isCollapsed && "mr-3"}`}
                                />
                                {!isCollapsed && (
                                    <span className="truncate transition-opacity duration-300 ease-in-out">
                                        {item.name}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={handleLogout}
                        title={isCollapsed ? "Logout" : undefined}
                        className={`group cursor-pointer flex w-full items-center rounded-md py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#1E293B] hover:text-white ${isCollapsed ? "justify-center px-0" : "px-3"
                            }`}
                    >
                        <LogOut className={`h-5 w-5 shrink-0 text-white transition-colors duration-300 group-hover:text-white ${!isCollapsed && "mr-3"}`} />
                        {!isCollapsed && <span className="truncate">Logout</span>}
                    </button>
                </div>
            </aside>
        </>
    );
}
