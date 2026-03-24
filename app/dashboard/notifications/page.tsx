"use client";

import { useState } from "react";
import {
    CheckCircle2,
    AlertCircle,
    AlertTriangle,
    Trash2,
    Bell
} from "lucide-react";

type NotificationType = "success" | "error" | "warning" | "info";

interface Notification {
    id: string;
    type: NotificationType;
    title: string;
    description: string;
    time: string;
    isRead: boolean;
}

const initialNotifications: Notification[] = [
    {
        id: "1",
        type: "success",
        title: "Chatbot Published",
        description: "Your 'Customer Support Bot' has been successfully published and is now live.",
        time: "2 hours ago",
        isRead: false,
    },
    {
        id: "2",
        type: "error",
        title: "High Error Rate Detected",
        description: "Your 'Sales Assistant' bot is experiencing an unusually high error rate. Please review.",
        time: "5 hours ago",
        isRead: false,
    },
    {
        id: "3",
        type: "warning",
        title: "Subscription Expiring Soon",
        description: "Your Pro plan subscription will expire in 7 days. Renew to continue using premium features.",
        time: "1 day ago",
        isRead: true,
    },
];

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, isRead: true } : n)
        );
    };

    const deleteNotification = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="p-6 md:p-10 max-w-6xl mx-auto">
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-slate-900">Notifications</h1>
                    {unreadCount > 0 && (
                        <span className="bg-rose-500 text-white text-sm font-medium px-2.5 py-0.5 rounded-full">
                            {unreadCount} new
                        </span>
                    )}
                </div>
                <p className="text-slate-500">Stay updated with important alerts and messages</p>
            </div>

            <div className="space-y-4">
                {notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <NotificationCard
                            key={notification.id}
                            notification={notification}
                            onMarkAsRead={() => markAsRead(notification.id)}
                            onDelete={() => deleteNotification(notification.id)}
                        />
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <Bell className="h-12 w-12 mb-4 opacity-20" />
                        <p>No notifications yet</p>
                    </div>
                )}
            </div>
        </div>
    );
}

interface NotificationCardProps {
    notification: Notification;
    onMarkAsRead: () => void;
    onDelete: () => void;
}

function NotificationCard({ notification, onMarkAsRead, onDelete }: NotificationCardProps) {
    const styles = {
        success: {
            bg: "bg-emerald-50/50",
            border: "border-l-emerald-500",
            icon: <CheckCircle2 className="h-5 w-5 text-emerald-500" />
        },
        error: {
            bg: "bg-rose-50/50",
            border: "border-l-rose-500",
            icon: <AlertCircle className="h-5 w-5 text-rose-500" />
        },
        warning: {
            bg: "bg-amber-50/50",
            border: "border-l-amber-500",
            icon: <AlertCircle className="h-5 w-5 text-amber-500" />
        },
        info: {
            bg: "bg-slate-50",
            border: "border-l-slate-400",
            icon: <Bell className="h-5 w-5 text-slate-400" />
        }
    };

    const currentStyle = styles[notification.type];

    return (
        <div className={`relative flex flex-col sm:flex-row items-start gap-4 p-5 rounded-xl border border-slate-200 border-l-[4px] shadow-sm transition-all duration-300 ${currentStyle.border} ${currentStyle.bg}`}>
            <div className="mt-1 shrink-0">
                {currentStyle.icon}
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold text-slate-900 truncate pr-4">
                        {notification.title}
                    </h3>
                    <span className="text-xs text-slate-400 shrink-0">
                        {notification.time}
                    </span>
                </div>

                <p className="text-sm text-slate-600 mb-4 leading-relaxed max-w-2xl">
                    {notification.description}
                </p>

                <div className="flex items-center gap-3">
                    {!notification.isRead && (
                        <button
                            onClick={onMarkAsRead}
                            className="bg-[#0B132B] text-white text-xs font-semibold px-4 py-2 rounded-md hover:bg-slate-800 transition-colors shadow-sm"
                        >
                            Mark as read
                        </button>
                    )}
                    <button
                        onClick={onDelete}
                        className="flex items-center gap-2 text-rose-600 border border-rose-200 bg-white/50 text-xs font-semibold px-4 py-2 rounded-md hover:bg-rose-50 hover:border-rose-300 transition-all shadow-sm"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
