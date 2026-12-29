import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Building2,
    BriefcaseBusiness,
    Users,
    CheckCircle2,
    Clock,
    XCircle,
    UserCheck,
    Plus,
    ArrowRight,
    RefreshCw,
    FileText,
    TrendingUp
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import { companyService } from "../../services/companyService";
import { jobService } from "../../services/jobService";
import { applicationService } from "../../services/applicationService";

import StatCard from "../../components/dashboard/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const Dashboard = () => {

    const { user } = useAuth();

    const [companies, setCompanies] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch recruiter dashboard data

    const fetchDashboardData = async () => {

        setLoading(true);
        setError("");

        try {

            const [
                companyData,
                jobData,
                applicationData
            ] = await Promise.all([

                companyService.getMyCompanies(),

                jobService.getMyJobs(),

                applicationService.getRecruiterApplications()

            ]);

            setCompanies(companyData.companies || []);

            setJobs(jobData.jobs || []);

            setApplications(
                applicationData.applications || []
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load recruiter dashboard"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchDashboardData();

    }, []);

    // Calculate statistics

    const activeJobs = jobs.filter(
        (job) => job.status === "active"
    ).length;

    const closedJobs = jobs.filter(
        (job) => job.status === "closed"
    ).length;

    const pending = applications.filter(
        (app) => app.status === "pending"
    ).length;

    const shortlisted = applications.filter(
        (app) => app.status === "shortlisted"
    ).length;

    const selected = applications.filter(
        (app) => app.status === "selected"
    ).length;

    const rejected = applications.filter(
        (app) => app.status === "rejected"
    ).length;

    const uniqueCandidates = new Set(
        applications
            .filter((app) => app.seeker_id != null)
            .map((app) => String(app.seeker_id))
    ).size;

    const stats = [

        {
            title: "Total Companies",
            value: companies.length,
            icon: Building2,
            color: "indigo"
        },

        {
            title: "Total Jobs",
            value: jobs.length,
            icon: BriefcaseBusiness,
            color: "purple"
        },

        {
            title: "Active Jobs",
            value: activeJobs,
            icon: CheckCircle2,
            color: "green"
        },

        {
            title: "Closed Jobs",
            value: closedJobs,
            icon: XCircle,
            color: "red"
        },

        {
            title: "Total Applications",
            value: applications.length,
            icon: FileText,
            color: "blue"
        },

        {
            title: "Unique Candidates",
            value: uniqueCandidates,
            icon: Users,
            color: "indigo"
        },

        {
            title: "Shortlisted Applications",
            value: shortlisted,
            icon: UserCheck,
            color: "blue"
        },

        {
            title: "Selected Applications",
            value: selected,
            icon: CheckCircle2,
            color: "green"
        }

    ];

    const recentApplications = [...applications]
        .sort(
            (a, b) =>
                new Date(b.applied_at) -
                new Date(a.applied_at)
        )
        .slice(0, 5);

    const recentJobs = [...jobs]
        .sort(
            (a, b) =>
                new Date(b.created_at) -
                new Date(a.created_at)
        )
        .slice(0, 5);

    const pipeline = [

        {
            title: "Pending",
            value: pending,
            color: "bg-amber-500",
            icon: Clock
        },

        {
            title: "Shortlisted",
            value: shortlisted,
            color: "bg-blue-500",
            icon: UserCheck
        },

        {
            title: "Selected",
            value: selected,
            color: "bg-green-500",
            icon: CheckCircle2
        },

        {
            title: "Rejected",
            value: rejected,
            color: "bg-red-500",
            icon: XCircle
        }

    ];

    if (loading) {

        return (
            <Loader message="Loading recruiter dashboard..." />
        );

    }

    if (error) {

        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="font-medium text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchDashboardData}
                    className="mx-auto mt-5 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white"
                >

                    <RefreshCw size={18} />

                    Try Again

                </button>

            </div>
        );

    }

    return (
        <div className="space-y-8">

            {/* Welcome Banner */}

            <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 to-violet-700 p-8 text-white md:p-10">

                <div className="relative z-10">

                    <p className="font-medium tracking-wide text-indigo-200">

                        RECRUITER WORKSPACE

                    </p>

                    <h1 className="mt-3 text-3xl font-bold md:text-4xl">

                        Welcome back, {user?.name?.split(" ")[0]}! 👋

                    </h1>

                    <p className="mt-4 max-w-xl text-indigo-100">

                        Manage your companies, publish job
                        opportunities and discover talented candidates.

                    </p>

                    <div className="mt-7 flex flex-wrap gap-4">

                        <Link
                            to="/recruiter/jobs"
                            className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-600 hover:bg-indigo-50"
                        >

                            <Plus size={20} />

                            Post a Job

                        </Link>

                        <Link
                            to="/recruiter/candidates"
                            className="flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
                        >

                            <Users size={20} />

                            View Candidates

                        </Link>

                    </div>

                </div>

                <div className="absolute -right-16 -top-20 h-80 w-80 rounded-full bg-white/10" />

                <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-white/10" />

            </section>

            {/* Statistics */}

            <section>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

                    <h2 className="text-xl font-bold">

                        Recruitment Overview

                    </h2>

                    <button
                        onClick={fetchDashboardData}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-100"
                    >

                        <RefreshCw size={17} />

                        Refresh

                    </button>

                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

                    {stats.map((stat) => (

                        <StatCard
                            key={stat.title}
                            {...stat}
                        />

                    ))}

                </div>

            </section>

            {/* Recruitment Pipeline */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-7 flex items-center gap-3">

                    <TrendingUp
                        size={25}
                        className="text-indigo-600"
                    />

                    <h2 className="text-xl font-bold">

                        Recruitment Pipeline

                    </h2>

                </div>

                <div className="space-y-6">

                    {pipeline.map((item) => {

                        const percentage =
                            applications.length > 0
                                ? Math.round(
                                    (item.value /
                                        applications.length) * 100
                                )
                                : 0;

                        const Icon = item.icon;

                        return (

                            <div key={item.title}>

                                <div className="mb-3 flex items-center justify-between">

                                    <div className="flex items-center gap-3">

                                        <Icon
                                            size={20}
                                            className="text-slate-500"
                                        />

                                        <span className="font-medium">

                                            {item.title}

                                        </span>

                                    </div>

                                    <span className="text-sm font-semibold text-slate-600">

                                        {item.value} ({percentage}%)

                                    </span>

                                </div>

                                <div
                                    role="progressbar"
                                    aria-label={item.title}
                                    aria-valuenow={percentage}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    className="h-3 overflow-hidden rounded-full bg-slate-100"
                                >

                                    <div
                                        style={{
                                            width: `${percentage}%`
                                        }}
                                        className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                                    />

                                </div>

                            </div>

                        );

                    })}

                </div>

            </section>

            {/* Quick Actions */}

            <section>

                <h2 className="mb-5 text-xl font-bold">

                    Quick Actions

                </h2>

                <div className="grid gap-5 md:grid-cols-3">

                    {[
                        {
                            title: "Manage Companies",
                            description: "Create and manage company profiles",
                            icon: Building2,
                            path: "/recruiter/companies"
                        },
                        {
                            title: "Manage Jobs",
                            description: "Publish and manage job openings",
                            icon: BriefcaseBusiness,
                            path: "/recruiter/jobs"
                        },
                        {
                            title: "Review Candidates",
                            description: "Review applications and update statuses",
                            icon: Users,
                            path: "/recruiter/candidates"
                        }
                    ].map(({ title, description, icon: Icon, path }) => (

                        <Link
                            key={title}
                            to={path}
                            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
                        >

                            <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">

                                <Icon size={25} />

                            </div>

                            <div className="flex-1">

                                <h3 className="font-semibold">

                                    {title}

                                </h3>

                                <p className="mt-1 text-xs text-slate-500">

                                    {description}

                                </p>

                            </div>

                            <ArrowRight
                                size={19}
                                className="shrink-0 text-slate-400 group-hover:text-indigo-600"
                            />

                        </Link>

                    ))}

                </div>

            </section>

            {/* Recent Applications */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-xl font-bold">

                        Recent Applications

                    </h2>

                    <Link
                        to="/recruiter/candidates"
                        className="flex items-center gap-2 text-sm font-semibold text-indigo-600"
                    >

                        View All

                        <ArrowRight size={18} />

                    </Link>

                </div>

                {recentApplications.length === 0 ? (

                    <EmptyState
                        icon={Users}
                        title="No Applications Yet"
                        description="Candidate applications will appear here when job seekers apply for your jobs."
                    />

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead className="bg-slate-50 text-slate-500">

                                <tr>

                                    <th className="p-4">Candidate</th>

                                    <th className="p-4">Job Title</th>

                                    <th className="p-4">Company</th>

                                    <th className="p-4">Applied Date</th>

                                    <th className="p-4">Status</th>

                                </tr>

                            </thead>

                            <tbody>

                                {recentApplications.map((app) => (

                                    <tr
                                        key={app.application_id || app.id}
                                        className="border-b border-slate-100 hover:bg-slate-50"
                                    >

                                        <td className="p-4">

                                            <p className="font-semibold">

                                                {app.candidate_name}

                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">

                                                {app.candidate_email}

                                            </p>

                                        </td>

                                        <td className="p-4">

                                            {app.job_title}

                                        </td>

                                        <td className="p-4">

                                            {app.company_name}

                                        </td>

                                        <td className="whitespace-nowrap p-4">

                                            {new Date(
                                                app.applied_at
                                            ).toLocaleDateString("en-IN")}

                                        </td>

                                        <td className="p-4">

                                            <StatusBadge
                                                status={app.status}
                                            />

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* Recent Jobs */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-xl font-bold">

                        Recent Job Postings

                    </h2>

                    <Link
                        to="/recruiter/jobs"
                        className="flex items-center gap-2 text-sm font-semibold text-indigo-600"
                    >

                        Manage Jobs

                        <ArrowRight size={18} />

                    </Link>

                </div>

                {recentJobs.length === 0 ? (

                    <EmptyState
                        icon={BriefcaseBusiness}
                        title="No Job Postings Yet"
                        description="Create your first job posting to start receiving applications."
                        actionText="Post a Job"
                        actionLink="/recruiter/jobs"
                    />

                ) : (

                    <div className="space-y-4">

                        {recentJobs.map((job) => (

                            <div
                                key={job.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-5"
                            >

                                <div className="flex items-center gap-4">

                                    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">

                                        <BriefcaseBusiness size={24} />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold">

                                            {job.title}

                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">

                                            {job.company_name ||
                                                companies.find(
                                                    (company) =>
                                                        String(company.id) ===
                                                        String(job.company_id)
                                                )?.company_name ||
                                                "Company"}

                                            {" · "}

                                            {job.location ||
                                                "Location not specified"}

                                        </p>

                                    </div>

                                </div>

                                <StatusBadge status={job.status} />

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </div>
    );

};

export default Dashboard;