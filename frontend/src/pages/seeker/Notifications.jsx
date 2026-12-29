import { useState } from "react";
import { Link } from "react-router-dom";

import {
    Bell,
    BellRing,
    Check,
    CheckCheck,
    CheckCircle2,
    XCircle,
    Clock,
    RefreshCw,
    ArrowRight
} from "lucide-react";

import toast from "react-hot-toast";

import {
    useNotifications
} from "../../context/NotificationContext";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const getNotificationStyle = (message) => {

    const text = String(message || "").toLowerCase();

    if (text.includes("shortlisted")) {

        return {
            icon: CheckCircle2,
            color: "bg-blue-100 text-blue-600"
        };

    }

    if (text.includes("rejected")) {

        return {
            icon: XCircle,
            color: "bg-red-100 text-red-600"
        };

    }

    if (text.includes("selected")) {

        return {
            icon: CheckCircle2,
            color: "bg-green-100 text-green-600"
        };

    }

    if (text.includes("pending")) {

        return {
            icon: Clock,
            color: "bg-amber-100 text-amber-600"
        };

    }

    return {
        icon: Bell,
        color: "bg-indigo-100 text-indigo-600"
    };

};

const Notifications = () => {

    const {
        notifications,
        unreadCount,
        loading,
        error,
        fetchNotifications,
        markAsRead,
        markAllAsRead
    } = useNotifications();

    const [filter, setFilter] = useState("all");
    const [busy, setBusy] = useState(false);

    const filteredNotifications = notifications
        .filter((notification) => {

            if (filter === "unread") {
                return !notification.is_read;
            }

            if (filter === "read") {
                return notification.is_read;
            }

            return true;

        })
        .sort((a, b) =>

            new Date(b.created_at) -
            new Date(a.created_at)

        );

    const handleMarkAsRead = async (id) => {

        if (busy) return;

        setBusy(true);

        try {

            await markAsRead(id);

            toast.success("Notification marked as read");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update notification"
            );

        } finally {

            setBusy(false);

        }

    };

    const handleMarkAllAsRead = async () => {

        if (busy || unreadCount === 0) return;

        setBusy(true);

        try {

            await markAllAsRead();

            toast.success("All notifications marked as read");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update notifications"
            );

        } finally {

            setBusy(false);

        }

    };

    if (loading) {

        return (
            <Loader message="Loading notifications..." />
        );

    }

    return (
        <div className="space-y-8">

            {/* Page heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">
                        Notifications
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Stay updated with your application activity.
                    </p>

                </div>

                <div className="flex flex-wrap gap-3">

                    <button
                        onClick={fetchNotifications}
                        disabled={busy}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-100"
                    >

                        <RefreshCw size={18} />

                        Refresh

                    </button>

                    <button
                        onClick={handleMarkAllAsRead}
                        disabled={busy || unreadCount === 0}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >

                        <CheckCheck size={19} />

                        Mark All as Read

                    </button>

                </div>

            </div>

            {/* Notification statistics */}

            <div className="grid gap-5 md:grid-cols-3">

                {[
                    {
                        title: "Total Notifications",
                        value: notifications.length,
                        icon: Bell,
                        color: "bg-indigo-100 text-indigo-600"
                    },
                    {
                        title: "Unread",
                        value: unreadCount,
                        icon: BellRing,
                        color: "bg-amber-100 text-amber-600"
                    },
                    {
                        title: "Read",
                        value: notifications.length - unreadCount,
                        icon: CheckCheck,
                        color: "bg-green-100 text-green-600"
                    }
                ].map(({ title, value, icon: Icon, color }) => (

                    <div
                        key={title}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >

                        <div>

                            <p className="text-sm text-slate-500">
                                {title}
                            </p>

                            <h2 className="mt-3 text-3xl font-bold">
                                {value}
                            </h2>

                        </div>

                        <div className={`rounded-xl p-4 ${color}`}>

                            <Icon size={27} />

                        </div>

                    </div>

                ))}

            </div>

            {/* Error message */}

            {error && (

                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">

                    {error}

                    <button
                        onClick={fetchNotifications}
                        className="ml-4 font-semibold underline"
                    >
                        Try Again
                    </button>

                </div>

            )}

            {/* Filters */}

            <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3">

                {[
                    { label: "All", value: "all" },
                    { label: "Unread", value: "unread" },
                    { label: "Read", value: "read" }
                ].map((item) => (

                    <button
                        key={item.value}
                        onClick={() => setFilter(item.value)}
                        aria-pressed={filter === item.value}
                        className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                            filter === item.value
                                ? "bg-indigo-600 text-white"
                                : "text-slate-600 hover:bg-slate-100"
                        }`}
                    >

                        {item.label}

                    </button>

                ))}

            </div>

            {/* Notifications list */}

            {filteredNotifications.length === 0 ? (

                <EmptyState
                    icon={Bell}
                    title="No Notifications"
                    description={
                        error
                            ? "Notifications could not be loaded. Please try again."
                            : filter === "unread"
                                ? "You're all caught up!"
                                : "Notifications will appear here when there is new activity."
                    }
                />

            ) : (

                <div className="space-y-4">

                    {filteredNotifications.map((notification) => {

                        const {
                            icon: Icon,
                            color
                        } = getNotificationStyle(
                            notification.message
                        );

                        return (

                            <article
                                key={notification.id}
                                className={`rounded-2xl border p-5 transition md:p-6 ${
                                    notification.is_read
                                        ? "border-slate-200 bg-white"
                                        : "border-indigo-200 bg-indigo-50/50"
                                }`}
                            >

                                <div className="flex items-start gap-4">

                                    <div className={`shrink-0 rounded-xl p-3 ${color}`}>

                                        <Icon size={25} />

                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <div className="flex flex-wrap items-center gap-3">

                                            <h3 className="font-semibold text-slate-900">

                                                Application Update

                                            </h3>

                                            {!notification.is_read && (

                                                <span className="rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white">

                                                    New

                                                </span>

                                            )}

                                        </div>

                                        <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">

                                            {notification.message}

                                        </p>

                                        <p className="mt-3 text-xs text-slate-400">

                                            {new Date(
                                                notification.created_at
                                            ).toLocaleString("en-IN")}

                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-4">

                                            <Link
                                                to="/seeker/applications"
                                                className="flex items-center gap-2 text-sm font-semibold text-indigo-600"
                                            >

                                                View Applications

                                                <ArrowRight size={16} />

                                            </Link>

                                            {!notification.is_read && (

                                                <button
                                                    disabled={busy}
                                                    onClick={() =>
                                                        handleMarkAsRead(
                                                            notification.id
                                                        )
                                                    }
                                                    className="flex items-center gap-2 text-sm font-semibold text-slate-600 disabled:opacity-50"
                                                >

                                                    <Check size={17} />

                                                    Mark as Read

                                                </button>

                                            )}

                                        </div>

                                    </div>

                                </div>

                            </article>

                        );

                    })}

                </div>

            )}

        </div>
    );

};

export default Notifications;