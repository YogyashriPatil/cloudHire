import { Link } from "react-router-dom";
import { Cloud } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-slate-950 px-6 pb-8 pt-16 text-slate-400">

            <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

                <div>

                    <Link to="/" className="flex items-center gap-3 text-2xl font-bold text-white">

                        <Cloud className="text-indigo-400" />

                        CloudHire

                    </Link>

                    <p className="mt-5 max-w-sm leading-relaxed">
                        A cloud-powered recruitment platform connecting
                        talented professionals with career opportunities.
                    </p>

                </div>

                <div className="flex flex-col gap-4">

                    <h3 className="font-bold text-white">
                        Job Seekers
                    </h3>

                    <Link to="/jobs" className="hover:text-white">
                        Find Jobs
                    </Link>

                    <Link to="/register" className="hover:text-white">
                        Create Account
                    </Link>

                    <Link to="/login" className="hover:text-white">
                        Sign In
                    </Link>

                </div>

                <div className="flex flex-col gap-4">

                    <h3 className="font-bold text-white">
                        Recruiters
                    </h3>

                    <Link
                        to="/register?role=recruiter"
                        className="hover:text-white"
                    >
                        Start Hiring
                    </Link>

                    <Link to="/login" className="hover:text-white">
                        Recruiter Login
                    </Link>

                </div>

            </div>

            <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-8 text-center text-sm">

                © {new Date().getFullYear()} CloudHire.
                All rights reserved.

            </div>

        </footer>
    );
};

export default Footer;