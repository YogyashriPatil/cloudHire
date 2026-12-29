import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
    Users,
    FileText,
    Clock,
    UserCheck,
    CheckCircle2,
    XCircle,
    Search,
    RefreshCw
} from "lucide-react";

import { applicationService } from "../../services/applicationService";

import CandidateCard from "../../components/recruiter/CandidateCard";

import CandidateDetailsModal from "../../components/recruiter/CandidateDetailsModal";

import StatCard from "../../components/dashboard/StatCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const Candidates = () => {

    const [searchParams] = useSearchParams();

    const [candidates, setCandidates] = useState([]);

    const [selectedCandidate, setSelectedCandidate] =
        useState(null);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] =
        useState("all");

    const [companyFilter, setCompanyFilter] =
        useState(searchParams.get("company") || "all");

    const [jobFilter, setJobFilter] =
        useState(searchParams.get("job") || "all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCandidates = async () => {

        setLoading(true);
        setError("");

        try {

            const data =
                await applicationService.getRecruiterApplications();

            setCandidates(data.applications || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load candidates"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchCandidates();

    }, []);

    const handleStatusUpdated = (applicationId, status) => {

        setCandidates((previous) =>

            previous.map((candidate) =>

                String(
                    candidate.application_id || candidate.id
                ) === String(applicationId)

                    ? {
                        ...candidate,
                        status
                    }

                    : candidate

            )

        );

        setSelectedCandidate((previous) =>

            previous
                ? {
                    ...previous,
                    status
                }
                : null

        );

    };

    const companies = [

        ...new Set(
            candidates
                .map((candidate) => candidate.company_name)
                .filter(Boolean)
        )

    ].sort();

    const jobs = [

        ...new Set(
            candidates
                .filter((candidate) =>
                    companyFilter === "all" ||
                    candidate.company_name === companyFilter
                )
                .map((candidate) => candidate.job_title)
                .filter(Boolean)
        )

    ].sort();

    const uniqueCandidates = new Set(

        candidates
            .filter((candidate) => candidate.seeker_id != null)
            .map((candidate) => String(candidate.seeker_id))

    ).size;

    const stats = [

        {
            title: "Total Applications",
            value: candidates.length,
            icon: FileText,
            color: "indigo"
        },

        {
            title: "Unique Candidates",
            value: uniqueCandidates,
            icon: Users,
            color: "purple"
        },

        {
            title: "Pending",
            value: candidates.filter(
                (candidate) => candidate.status === "pending"
            ).length,
            icon: Clock,
            color: "amber"
        },

        {
            title: "Shortlisted",
            value: candidates.filter(
                (candidate) => candidate.status === "shortlisted"
            ).length,
            icon: UserCheck,
            color: "blue"
        },

        {
            title: "Selected",
            value: candidates.filter(
                (candidate) => candidate.status === "selected"
            ).length,
            icon: CheckCircle2,
            color: "green"
        },

        {
            title: "Rejected",
            value: candidates.filter(
                (candidate) => candidate.status === "rejected"
            ).length,
            icon: XCircle,
            color: "red"
        }

    ];

    const filteredCandidates = candidates
        .filter((candidate) => {

            const keyword = search.trim().toLowerCase();

            const matchesSearch = [

                candidate.candidate_name,
                candidate.candidate_email,
                candidate.job_title,
                candidate.company_name

            ].some((value) =>

                String(value || "")
                    .toLowerCase()
                    .includes(keyword)

            );

            const matchesStatus =
                statusFilter === "all" ||
                candidate.status === statusFilter;

            const matchesCompany =
                companyFilter === "all" ||
                candidate.company_name === companyFilter;

            const matchesJob =
                jobFilter === "all" ||
                candidate.job_title === jobFilter;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesCompany &&
                matchesJob
            );

        })
        .sort((a, b) =>

            new Date(b.applied_at) -
            new Date(a.applied_at)

        );

    const resetFilters = () => {

        setSearch("");
        setStatusFilter("all");
        setCompanyFilter("all");
        setJobFilter("all");

    };

    if (loading) {

        return <Loader message="Loading candidates..." />;

    }

    if (error) {

        return (

            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="text-red-600">

                    {error}

                </p>

                <button
                    onClick={fetchCandidates}
                    className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 text-white"
                >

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

                        Candidate Management

                    </h1>

                    <p className="mt-2 text-slate-500">

                        Review applications and manage your recruitment pipeline.

                    </p>

                </div>

                <button
                    onClick={fetchCandidates}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold hover:bg-slate-100"
                >

                    <RefreshCw size={18} />

                    Refresh

                </button>

            </div>

            {/* Statistics */}

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {stats.map((stat) => (

                    <StatCard
                        key={stat.title}
                        {...stat}
                    />

                ))}

            </div>

            {/* Search and filters */}

            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">

                    <Search
                        size={20}
                        className="text-slate-400"
                    />

                    <input
                        aria-label="Search candidates"
                        placeholder="Search candidate name, email or job title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full py-4 outline-none"
                    />

                </div>

                <div className="grid gap-4 md:grid-cols-3">

                    <select
                        aria-label="Filter application status"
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

                    <select
                        aria-label="Filter company"
                        value={companyFilter}
                        onChange={(e) => {

                            setCompanyFilter(e.target.value);
                            setJobFilter("all");

                        }}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none"
                    >

                        <option value="all">All Companies</option>

                        {companies.map((company) => (

                            <option
                                key={company}
                                value={company}
                            >

                                {company}

                            </option>

                        ))}

                    </select>

                    <select
                        aria-label="Filter job title"
                        value={jobFilter}
                        onChange={(e) =>
                            setJobFilter(e.target.value)
                        }
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none"
                    >

                        <option value="all">All Job Titles</option>

                        {jobs.map((job) => (

                            <option key={job} value={job}>

                                {job}

                            </option>

                        ))}

                    </select>

                </div>

                <button
                    onClick={resetFilters}
                    className="text-sm font-semibold text-indigo-600 hover:underline"
                >

                    Reset Filters

                </button>

            </section>

            {/* Results heading */}

            <p className="font-medium text-slate-600">

                Showing {filteredCandidates.length} of{" "}

                {candidates.length} applications

            </p>

            {/* Candidate listings */}

            {candidates.length === 0 ? (

                <EmptyState
                    icon={Users}
                    title="No Applications Yet"
                    description="Candidate applications will appear here when job seekers apply for your published jobs."
                    actionText="Manage Jobs"
                    actionLink="/recruiter/jobs"
                />

            ) : filteredCandidates.length === 0 ? (

                <EmptyState
                    icon={Search}
                    title="No Matching Candidates"
                    description="Try changing your search keyword or filters."
                />

            ) : (

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {filteredCandidates.map((candidate) => (

                        <CandidateCard
                            key={
                                candidate.application_id ||
                                candidate.id
                            }
                            candidate={candidate}
                            onView={setSelectedCandidate}
                        />

                    ))}

                </div>

            )}

            {/* Candidate details modal */}

            {selectedCandidate && (

                <CandidateDetailsModal
                    key={
                        selectedCandidate.application_id ||
                        selectedCandidate.id
                    }
                    candidate={selectedCandidate}
                    onClose={() => setSelectedCandidate(null)}
                    onStatusUpdated={handleStatusUpdated}
                />

            )}

        </div>

    );

};

export default Candidates;