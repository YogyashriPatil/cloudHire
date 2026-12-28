import { NavLink, Link, useNavigate } from "react-router-dom";
import {
    Cloud,
    LayoutDashboard,
    BriefcaseBusiness,
    UserRound,
    FileText,
    Bookmark,
    Bell,
    Building2,
    Users,
    LogOut,
    X
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const seekerMenu = [
    {
        title: "Dashboard",
        path: "/seeker/dashboard",
        icon: LayoutDashboard
    },
    {
        title: "Find Jobs",
        path: "/seeker/jobs",
        icon: BriefcaseBusiness
    },
    {
        title: "My Applications",
        path: "/seeker/applications",
        icon: FileText
    },
    {
        title: "Saved Jobs",
        path: "/seeker/saved-jobs",
        icon: Bookmark
    },
    {
        title: "My Profile",
        path: "/seeker/profile",
        icon: UserRound
    },
    {
        title: "Notifications",
        path: "/seeker/notifications",
        icon: Bell
    }
];

const recruiterMenu = [
    {
        title: "Dashboard",
        path: "/recruiter/dashboard",
        icon: LayoutDashboard
    },
    {
        title: "My Companies",
        path: "/recruiter/companies",
        icon: Building2
    },
    {
        title: "Manage Jobs",
        path: "/recruiter/jobs",
        icon: BriefcaseBusiness
    },
    {
        title: "Candidates",
        path: "/recruiter/candidates",
        icon: Users
    }
];

const Sidebar = ({ isOpen, onClose }) => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const menuItems =
        user?.role === "recruiter"
            ? recruiterMenu
            : seekerMenu;

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully");
        navigate("/login", { replace: true });
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform duration-300 lg:translate-x-0 ${
                    isOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                }`}
            >

                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-slate-800 px-6">

                    <Link to="/" className="flex items-center gap-3">

                        <div className="rounded-xl bg-indigo-600 p-2.5">
                            <Cloud size={25} />
                        </div>

                        <span className="text-xl font-bold">
                            Cloud<span className="text-indigo-400">Hire</span>
                        </span>

                    </Link>

                    <button
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="lg:hidden"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* User role */}
                <div className="px-6 py-6">

                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Workspace
                    </span>

                    <p className="mt-2 font-semibold text-indigo-400">
                        {user?.role === "recruiter"
                            ? "Recruiter Portal"
                            : "Job Seeker Portal"}
                    </p>

                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 overflow-y-auto px-4">

                    {menuItems.map(({ title, path, icon: Icon }) => (

                        <NavLink
                            key={path}
                            to={path}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >

                            <Icon size={21} />

                            {title}

                        </NavLink>

                    ))}

                </nav>

                {/* Logout */}
                <div className="border-t border-slate-800 p-4">

                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                    >

                        <LogOut size={21} />

                        Logout

                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;