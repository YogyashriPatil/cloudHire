import { useEffect, useState } from "react";

import {
    FileText,
    Search,
    Clock,
    Users,
    CheckCircle2,
    XCircle,
    Building2,
    MapPin,
    CalendarDays,
    RefreshCw
} from "lucide-react";

import { applicationService } from "../../services/applicationService";

import StatCard from "../../components/dashboard/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const Applications = () => {

    const [applications, setApplications] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchApplications = async () => {

        setLoading(true);
        setError("");

        try {

            const data =
                await applicationService.getMyApplications();

            setApplications(data.applications || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load applications"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchApplications();

    }, []);

    const stats = [

        {
            title: "Total Applications",
            value: applications.length,
            icon: FileText,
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
            title: "Rejected",
            value: applications.filter(
                (app) => app.status === "rejected"
            ).length,
            icon: XCircle,
            color: "red"
        }

    ];

    const filteredApplications = applications
        .filter((application) => {

            const keyword = search.trim().toLowerCase();

            const matchesSearch = [

                application.title,
                application.job_title,
                application.company_name,
                application.location

            ].some((value) =>

                String(value || "")
                    .toLowerCase()
                    .includes(keyword)

            );

            const matchesStatus =
                statusFilter === "all" ||
                application.status === statusFilter;

            return matchesSearch && matchesStatus;

        })
        .sort((a, b) =>
            new Date(b.applied_at) -
            new Date(a.applied_at)
        );

    if (loading) {

        return (
            <Loader message="Loading your applications..." />
        );

    }

    if (error) {

        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="font-medium text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchApplications}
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

            {/* Page heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">
                        My Applications
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Track and manage your job applications.
                    </p>

                </div>

                <button
                    onClick={fetchApplications}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold hover:bg-slate-100"
                >

                    <RefreshCw size={18} />

                    Refresh

                </button>

            </div>

            {/* Statistics */}

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">

                {stats.map((stat) => (

                    <StatCard
                        key={stat.title}
                        {...stat}
                    />

                ))}

            </div>

            {/* Search and filters */}

            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_220px]">

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">

                    <Search
                        size={20}
                        className="text-slate-400"
                    />

                    <input
                        type="text"
                        aria-label="Search applications"
                        placeholder="Search job title or company..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="w-full py-3.5 outline-none"
                    />

                </div>

                <select
                    aria-label="Filter by application status"
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none"
                >

                    <option value="all">All Statuses</option>

                    <option value="pending">Pending</option>

                    <option value="shortlisted">Shortlisted</option>

                    <option value="selected">Selected</option>

                    <option value="rejected">Rejected</option>

                </select>

            </div>

            <p className="font-medium text-slate-600">

                Showing {filteredApplications.length} of{" "}
                {applications.length} applications

            </p>

            {/* Applications */}

            {applications.length === 0 ? (

                <EmptyState
                    icon={FileText}
                    title="No Applications Yet"
                    description="Explore available opportunities and submit your first job application."
                    actionText="Browse Jobs"
                    actionLink="/seeker/jobs"
                />

            ) : filteredApplications.length === 0 ? (

                <EmptyState
                    icon={Search}
                    title="No Matching Applications"
                    description="Try changing your search keyword or application status filter."
                />

            ) : (

                <div className="space-y-4">

                    {filteredApplications.map((application) => (

                        <article
                            key={application.id || application.application_id}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-200"
                        >

                            <div className="flex flex-wrap items-start justify-between gap-4">

                                <div className="flex items-start gap-4">

                                    <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">

                                        <Building2 size={28} />

                                    </div>

                                    <div>

                                        <h2 className="text-xl font-bold">

                                            {application.title ||
                                                application.job_title ||
                                                "Job Application"}

                                        </h2>

                                        <p className="mt-1 text-slate-500">

                                            {application.company_name}

                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-500">

                                            <span className="flex items-center gap-2">

                                                <MapPin size={17} />

                                                {application.location ||
                                                    "Not specified"}

                                            </span>

                                            <span className="flex items-center gap-2">

                                                <CalendarDays size={17} />

                                                Applied on{" "}

                                                {new Date(
                                                    application.applied_at
                                                ).toLocaleDateString("en-IN")}

                                            </span>

                                        </div>

                                    </div>

                                </div>

                                <StatusBadge
                                    status={application.status}
                                />

                            </div>

                            {/* Application status message */}

                            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">

                                {application.status === "pending" &&
                                    "Your application has been submitted and is awaiting recruiter review."}

                                {application.status === "shortlisted" &&
                                    "Congratulations! Your application has been shortlisted."}

                                {application.status === "selected" &&
                                    "Congratulations! You have been selected for this opportunity."}

                                {application.status === "rejected" &&
                                    "Your application was not selected. Keep exploring other opportunities."}

                            </div>

                        </article>

                    ))}

                </div>

            )}

        </div>
    );
};

export default Applications;