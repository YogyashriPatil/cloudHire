import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Menu,
    Bell,
    ChevronDown,
    UserRound,
    LogOut
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import {
    useNotifications
} from "../../context/NotificationContext";
const Topbar = ({ onMenuClick }) => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { unreadCount } = useNotifications();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const initials = user?.name
        ?.trim()
        .split(/\s+/)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "U";

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully");
        navigate("/login", { replace: true });
    };

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-8">

            {/* Left section */}
            <div className="flex items-center gap-4">

                <button
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={24} />
                </button>

                <div>

                    <h2 className="font-bold text-slate-900 md:text-xl">
                        Welcome, {user?.name?.split(" ")[0]}
                    </h2>

                    <p className="hidden text-sm text-slate-500 sm:block">
                        Manage your CloudHire workspace
                    </p>

                </div>

            </div>

            {/* Right section */}
            <div className="flex items-center gap-4">

                {user?.role === "job_seeker" && (

                    <Link
                        to="/seeker/notifications"
                        aria-label="Notifications"
                        className="rounded-xl border border-slate-200 p-3 text-slate-600 hover:bg-slate-100"
                    >
                        <Bell size={21} />
                    </Link>

                )}

                {/* User dropdown */}
                <div className="relative">

                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        aria-expanded={dropdownOpen}
                        aria-label="User menu"
                        className="flex items-center gap-3"
                    >

                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                            {initials}
                        </div>

                        <div className="hidden text-left md:block">

                            <p className="text-sm font-semibold">
                                {user?.name}
                            </p>

                            <p className="text-xs text-slate-500">
                                {user?.role === "recruiter"
                                    ? "Recruiter"
                                    : "Job Seeker"}
                            </p>

                        </div>

                        <ChevronDown
                            size={17}
                            className="text-slate-500"
                        />

                    </button>

                    {dropdownOpen && (

                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setDropdownOpen(false)}
                            />

                            <div className="absolute right-0 z-20 mt-4 w-64 rounded-xl border border-slate-200 bg-white shadow-xl">

                                <div className="border-b border-slate-100 p-4">

                                    <p className="font-semibold">
                                        {user?.name}
                                    </p>

                                    <p className="break-all text-sm text-slate-500">
                                        {user?.email}
                                    </p>

                                </div>

                                {user?.role === "job_seeker" && (

                                    <Link
                                        to="/seeker/notifications"
                                        aria-label={`Notifications, ${unreadCount} unread`}
                                        className="relative rounded-xl border border-slate-200 p-3 text-slate-600 transition hover:bg-slate-100"
                                    >

                                        <Bell size={21} />

                                        {unreadCount > 0 && (

                                            <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">

                                                {unreadCount > 99
                                                    ? "99+"
                                                    : unreadCount}

                                            </span>

                                        )}

                                    </Link>

                                )}

                                <button
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                                >

                                    <LogOut size={18} />

                                    Logout

                                </button>

                            </div>
                        </>

                    )}

                </div>

            </div>

        </header>
    );
};

export default Topbar;