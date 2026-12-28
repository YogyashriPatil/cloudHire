import { useState } from "react";
import { Link } from "react-router-dom";
import { Cloud, Menu, X, ArrowUpRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, isAuthenticated } = useAuth();

    const dashboardPath =
        user?.role === "recruiter"
            ? "/recruiter/dashboard"
            : "/seeker/dashboard";

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">

            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                        <Cloud size={25} />
                    </div>

                    <span className="text-2xl font-bold tracking-tight">
                        Cloud<span className="text-indigo-600">Hire</span>
                    </span>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">

                    <Link
                        to="/jobs"
                        className="font-medium text-slate-600 hover:text-indigo-600"
                    >
                        Find Jobs
                    </Link>

                    <a
                        href="/#features"
                        className="font-medium text-slate-600 hover:text-indigo-600"
                    >
                        Features
                    </a>

                    <a
                        href="/#recruiters"
                        className="font-medium text-slate-600 hover:text-indigo-600"
                    >
                        For Recruiters
                    </a>

                </div>

                {/* Authentication buttons */}
                <div className="hidden items-center gap-4 md:flex">

                    {isAuthenticated ? (
                        <Link
                            to={dashboardPath}
                            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="font-semibold text-slate-700 hover:text-indigo-600"
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
                            >
                                Get Started
                                <ArrowUpRight size={18} />
                            </Link>
                        </>
                    )}

                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden"
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>

            </nav>

            {/* Mobile navigation */}
            {isOpen && (
                <div className="flex flex-col gap-5 border-t bg-white p-6 md:hidden">

                    <Link to="/jobs" onClick={() => setIsOpen(false)}>
                        Find Jobs
                    </Link>

                    <a href="/#features" onClick={() => setIsOpen(false)}>
                        Features
                    </a>

                    <a href="/#recruiters" onClick={() => setIsOpen(false)}>
                        For Recruiters
                    </a>

                    {isAuthenticated ? (
                        <Link to={dashboardPath} onClick={() => setIsOpen(false)}>
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setIsOpen(false)}>
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                onClick={() => setIsOpen(false)}
                                className="rounded-xl bg-indigo-600 p-3 text-center text-white"
                            >
                                Get Started
                            </Link>
                        </>
                    )}

                </div>
            )}

        </header>
    );
};

export default Navbar;