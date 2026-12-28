import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    Search,
    MapPin,
    ArrowRight,
    Sparkles,
    BriefcaseBusiness,
    Cloud,
    ShieldCheck
} from "lucide-react";

const Hero = () => {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();

        const params = new URLSearchParams();

        if (search.trim()) {
            params.set("search", search.trim());
        }

        if (location.trim()) {
            params.set("location", location.trim());
        }

        navigate(`/jobs?${params.toString()}`);
    };

    return (
        <section className="relative overflow-hidden bg-slate-950 px-6 py-28 text-white md:py-36">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl text-center">

                <div className="animate-fade-up mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">

                    <Sparkles size={16} />

                    Your next opportunity starts here

                </div>

                <h1 className="animate-fade-up text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">

                    Find your dream job.

                    <br />

                    <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">
                        Build your future.
                    </span>

                </h1>

                <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-400">

                    Connect with recruiters, discover exciting career
                    opportunities, and manage your entire job application
                    journey in one powerful platform.

                </p>

                {/* Search form */}
                <form
                    onSubmit={handleSearch}
                    className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 rounded-2xl border border-slate-700 bg-white p-3 shadow-2xl md:flex-row"
                >

                    <div className="flex flex-1 items-center gap-3 px-4 py-3">

                        <Search className="text-slate-400" size={22} />

                        <input
                            type="text"
                            aria-label="Job title or skills"
                            placeholder="Job title, skills or company"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full text-slate-900 outline-none"
                        />

                    </div>

                    <div className="flex flex-1 items-center gap-3 px-4 py-3 md:border-l md:border-slate-200">

                        <MapPin className="text-slate-400" size={22} />

                        <input
                            type="text"
                            aria-label="Location"
                            placeholder="City or Remote"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full text-slate-900 outline-none"
                        />

                    </div>

                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold transition hover:bg-indigo-700"
                    >
                        Search Jobs
                        <ArrowRight size={20} />
                    </button>

                </form>

                {/* Popular searches */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">

                    <span className="text-slate-400">
                        Popular:
                    </span>

                    {[
                        "React Developer",
                        "Java Developer",
                        "DevOps",
                        "Full Stack"
                    ].map((job) => (
                        <Link
                            key={job}
                            to={`/jobs?search=${encodeURIComponent(job)}`}
                            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 transition hover:border-indigo-500 hover:text-white"
                        >
                            {job}
                        </Link>
                    ))}

                </div>

                {/* Platform highlights */}
                <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">

                    {[
                        {
                            icon: BriefcaseBusiness,
                            title: "Career Opportunities"
                        },
                        {
                            icon: Cloud,
                            title: "Cloud Powered"
                        },
                        {
                            icon: ShieldCheck,
                            title: "Private Resume Storage"
                        }
                    ].map(({ icon: Icon, title }) => (

                        <div
                            key={title}
                            className="flex items-center justify-center gap-3 text-slate-300"
                        >

                            <Icon size={22} className="text-indigo-400" />

                            <span className="font-medium">
                                {title}
                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Hero;