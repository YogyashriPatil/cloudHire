import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BriefcaseBusiness,
    Clock,
    CheckCircle2,
    Bookmark,
    Users,
    ArrowRight,
    MapPin,
    Building2,
    FileText,
    UserRound,
    Search,
    RefreshCw
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import { applicationService } from "../../services/applicationService";
import { jobService } from "../../services/jobService";
import { savedJobService } from "../../services/savedJobService";

import StatCard from "../../components/dashboard/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const Dashboard = () => {

    const { user } = useAuth();

    const [applications, setApplications] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboardData = async () => {

        setLoading(true);
        setError("");

        try {

            const [
                applicationData,
                jobData,
                savedJobData
            ] = await Promise.all([

                applicationService.getMyApplications(),

                jobService.getJobs(),

                savedJobService.getSavedJobs()

            ]);

            setApplications(
                applicationData.applications || []
            );

            setJobs(
                jobData.jobs || []
            );

            setSavedJobs(
                savedJobData.jobs || []
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load dashboard data"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const stats = [

        {
            title: "Total Applications",
            value: applications.length,
            icon: BriefcaseBusiness,
            color: "indigo"
        },

        {
            title: "Pending",
            value: applications.filter(
                (app) => app.status === "pending"
            ).length,
            icon: Clock,
            color: "amber"
        },

        {
            title: "Shortlisted",
            value: applications.filter(
                (app) => app.status === "shortlisted"
            ).length,
            icon: Users,
            color: "blue"
        },

        {
            title: "Selected",
            value: applications.filter(
                (app) => app.status === "selected"
            ).length,
            icon: CheckCircle2,
            color: "green"
        },

        {
            title: "Saved Jobs",
            value: savedJobs.length,
            icon: Bookmark,
            color: "purple"
        }

    ];

    const recentApplications = [...applications]
        .sort(
            (a, b) =>
                new Date(b.applied_at) -
                new Date(a.applied_at)
        )
        .slice(0, 5);

    const latestJobs = [...jobs]
        .sort(
            (a, b) =>
                new Date(b.created_at) -
                new Date(a.created_at)
        )
        .slice(0, 3);

    if (loading) {

        return <Loader message="Loading your dashboard..." />;

    }

    if (error) {

        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="font-medium text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchDashboardData}
                    className="mx-auto mt-4 flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white"
                >

                    <RefreshCw size={18} />

                    Try Again

                </button>

            </div>
        );

    }

    return (
        <div className="space-y-8">

            {/* Welcome banner */}

            <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 to-violet-700 p-8 text-white md:p-10">

                <div className="relative z-10">

                    <p className="font-medium text-indigo-200">
                        YOUR CAREER WORKSPACE
                    </p>

                    <h1 className="mt-3 text-3xl font-bold md:text-4xl">

                        Welcome back, {user?.name?.split(" ")[0]}! 👋

                    </h1>

                    <p className="mt-4 max-w-xl text-indigo-100">

                        Explore new opportunities, track your
                        applications and take the next step
                        in your career.

                    </p>

                    <Link
                        to="/seeker/jobs"
                        className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-600 hover:bg-indigo-50"
                    >

                        Explore Jobs

                        <ArrowRight size={19} />

                    </Link>

                </div>

                <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10" />

                <div className="absolute -bottom-24 right-32 h-64 w-64 rounded-full bg-white/10" />

            </section>

            {/* Statistics */}

            <section>

                <h2 className="mb-5 text-xl font-bold">
                    Application Overview
                </h2>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">

                    {stats.map((stat) => (

                        <StatCard
                            key={stat.title}
                            {...stat}
                        />

                    ))}

                </div>

            </section>

            {/* Quick actions */}

            <section>

                <h2 className="mb-5 text-xl font-bold">
                    Quick Actions
                </h2>

                <div className="grid gap-4 md:grid-cols-3">

                    {[
                        {
                            title: "Find Jobs",
                            description: "Explore career opportunities",
                            icon: Search,
                            path: "/seeker/jobs"
                        },
                        {
                            title: "Update Profile",
                            description: "Complete your professional profile",
                            icon: UserRound,
                            path: "/seeker/profile"
                        },
                        {
                            title: "My Applications",
                            description: "Track your application status",
                            icon: FileText,
                            path: "/seeker/applications"
                        }
                    ].map((action) => (

                        <Link
                            key={action.title}
                            to={action.path}
                            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
                        >

                            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">

                                <action.icon size={24} />

                            </div>

                            <div className="flex-1">

                                <h3 className="font-semibold">
                                    {action.title}
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    {action.description}
                                </p>

                            </div>

                            <ArrowRight
                                size={18}
                                className="text-slate-400 group-hover:text-indigo-600"
                            />

                        </Link>

                    ))}

                </div>

            </section>

            {/* Recent applications */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-xl font-bold">
                        Recent Applications
                    </h2>

                    <Link
                        to="/seeker/applications"
                        className="flex items-center gap-2 text-sm font-semibold text-indigo-600"
                    >

                        View All

                        <ArrowRight size={17} />

                    </Link>

                </div>

                {recentApplications.length === 0 ? (

                    <div className="py-12 text-center">

                        <FileText
                            size={40}
                            className="mx-auto text-slate-300"
                        />

                        <p className="mt-4 font-medium">
                            No applications yet
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            Start applying for jobs to see them here.
                        </p>

                        <Link
                            to="/seeker/jobs"
                            className="mt-4 inline-block font-semibold text-indigo-600"
                        >

                            Browse Jobs

                        </Link>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead className="bg-slate-50 text-slate-500">

                                <tr>

                                    <th className="p-4">Job Title</th>

                                    <th className="p-4">Company</th>

                                    <th className="p-4">Applied Date</th>

                                    <th className="p-4">Status</th>

                                </tr>

                            </thead>

                            <tbody>

                                {recentApplications.map((application) => (

                                    <tr
                                        key={application.id || application.application_id}
                                        className="border-b border-slate-100 hover:bg-slate-50"
                                    >

                                        <td className="p-4 font-medium">

                                            {application.title ||
                                                application.job_title ||
                                                "Job"}

                                        </td>

                                        <td className="p-4 text-slate-600">

                                            {application.company_name}

                                        </td>

                                        <td className="whitespace-nowrap p-4 text-slate-600">

                                            {new Date(
                                                application.applied_at
                                            ).toLocaleDateString("en-IN")}

                                        </td>

                                        <td className="p-4">

                                            <StatusBadge
                                                status={application.status}
                                            />

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* Latest jobs */}

            <section>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-xl font-bold">
                        Latest Job Opportunities
                    </h2>

                    <Link
                        to="/seeker/jobs"
                        className="flex items-center gap-2 text-sm font-semibold text-indigo-600"
                    >

                        View All Jobs

                        <ArrowRight size={17} />

                    </Link>

                </div>

                {latestJobs.length === 0 ? (

                    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">

                        No active jobs available right now.

                    </div>

                ) : (

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {latestJobs.map((job) => (

                            <article
                                key={job.id}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
                            >

                                <div className="mb-4 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600">

                                    <Building2 size={25} />

                                </div>

                                <h3 className="text-lg font-bold">

                                    {job.title}

                                </h3>

                                <p className="mt-2 text-sm text-slate-500">

                                    {job.company_name}

                                </p>

                                <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">

                                    <MapPin size={17} />

                                    {job.location || "Not specified"}

                                </div>

                                <p className="mt-4 font-semibold text-green-600">

                                    {job.salary || "Salary not disclosed"}

                                </p>

                                <Link
                                    to={`/seeker/jobs?search=${encodeURIComponent(job.title)}`}
                                    className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-indigo-200 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
                                >

                                    Explore Job

                                    <ArrowRight size={17} />

                                </Link>

                            </article>

                        ))}

                    </div>

                )}

            </section>

        </div>
    );
};

export default Dashboard;