import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

import {
    BriefcaseBusiness,
    Plus,
    Search,
    RefreshCw,
    CheckCircle2,
    XCircle,
    Building2
} from "lucide-react";

import toast from "react-hot-toast";

import { companyService } from "../../services/companyService";
import { jobService } from "../../services/jobService";

import JobForm from "../../components/recruiter/JobForm";
import RecruiterJobCard from "../../components/recruiter/RecruiterJobCard";

import StatCard from "../../components/dashboard/StatCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const ManageJobs = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const requestedCompany = searchParams.get("company") || "";

    const [companies, setCompanies] = useState([]);
    const [jobs, setJobs] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [companyFilter, setCompanyFilter] = useState("all");

    const [showForm, setShowForm] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [defaultCompanyId, setDefaultCompanyId] = useState("");

    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState(null);
    const [error, setError] = useState("");

    const fetchData = async () => {

        setLoading(true);
        setError("");

        try {

            const [companyData, jobData] = await Promise.all([

                companyService.getMyCompanies(),

                jobService.getMyJobs()

            ]);

            setCompanies(companyData.companies || []);
            setJobs(jobData.jobs || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load job postings"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchData();

    }, []);

    // Open job form when arriving from a company card.

    useEffect(() => {

        if (loading || !requestedCompany) return;

        const validCompany = companies.some(

            (company) =>
                String(company.id) === requestedCompany

        );

        if (validCompany) {

            setDefaultCompanyId(requestedCompany);
            setEditingJob(null);
            setShowForm(true);

        }

        setSearchParams((previous) => {

            const params = new URLSearchParams(previous);

            params.delete("company");

            return params;

        }, { replace: true });

    }, [
        loading,
        companies,
        requestedCompany,
        setSearchParams
    ]);

    const getCompanyName = (job) => {

        return job.company_name ||

            companies.find(

                (company) =>
                    String(company.id) === String(job.company_id)

            )?.company_name ||

            "Company";

    };

    const handleCreate = () => {

        if (companies.length === 0) {

            toast.error("Register a company before posting jobs");

            return;

        }

        setEditingJob(null);

        setDefaultCompanyId(
            companyFilter !== "all" ? companyFilter : ""
        );

        setShowForm(true);

    };

    const handleEdit = (job) => {

        setEditingJob(job);
        setDefaultCompanyId("");
        setShowForm(true);

    };

    const handleCloseForm = () => {

        setShowForm(false);
        setEditingJob(null);
        setDefaultCompanyId("");

    };

    const handleSuccess = () => {

        handleCloseForm();

        fetchData();

    };

    const handleToggleStatus = async (job) => {

        if (busyId !== null) return;

        const newStatus =
            job.status === "active" ? "closed" : "active";

        const confirmed = window.confirm(

            newStatus === "closed"

                ? `Close "${job.title}"? New applications will no longer be accepted.`

                : `Reopen "${job.title}" for applications?`

        );

        if (!confirmed) return;

        setBusyId(String(job.id));

        try {

            await jobService.updateJobStatus(
                job.id,
                newStatus
            );

            setJobs((previous) =>

                previous.map((item) =>

                    String(item.id) === String(job.id)

                        ? {
                            ...item,
                            status: newStatus
                        }

                        : item

                )

            );

            toast.success(

                newStatus === "closed"
                    ? "Job closed successfully"
                    : "Job reopened successfully"

            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update job status"
            );

        } finally {

            setBusyId(null);

        }

    };

    const activeJobs = jobs.filter(
        (job) => job.status === "active"
    ).length;

    const closedJobs = jobs.filter(
        (job) => job.status === "closed"
    ).length;

    const filteredJobs = jobs
        .filter((job) => {

            const keyword = search.trim().toLowerCase();

            const matchesSearch = [

                job.title,
                job.description,
                job.location,
                job.skills,
                getCompanyName(job)

            ].some((value) =>

                String(value || "")
                    .toLowerCase()
                    .includes(keyword)

            );

            const matchesStatus =
                statusFilter === "all" ||
                job.status === statusFilter;

            const matchesCompany =
                companyFilter === "all" ||
                String(job.company_id) === companyFilter;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesCompany
            );

        })
        .sort((a, b) =>

            new Date(b.created_at) -
            new Date(a.created_at)

        );

    if (loading) {

        return <Loader message="Loading job postings..." />;

    }

    if (error) {

        return (

            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="text-red-600">

                    {error}

                </p>

                <button
                    onClick={fetchData}
                    className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 text-white"
                >

                    Try Again

                </button>

            </div>

        );

    }

    return (

        <div className="space-y-8">

            {/* Page Heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">

                        Manage Jobs

                    </h1>

                    <p className="mt-2 text-slate-500">

                        Create, edit and manage your job opportunities.

                    </p>

                </div>

                <button
                    onClick={handleCreate}
                    disabled={companies.length === 0}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >

                    <Plus size={21} />

                    Post a Job

                </button>

            </div>

            {/* Statistics */}

            <div className="grid gap-5 md:grid-cols-3">

                <StatCard
                    title="Total Jobs"
                    value={jobs.length}
                    icon={BriefcaseBusiness}
                    color="indigo"
                />

                <StatCard
                    title="Active Jobs"
                    value={activeJobs}
                    icon={CheckCircle2}
                    color="green"
                />

                <StatCard
                    title="Closed Jobs"
                    value={closedJobs}
                    icon={XCircle}
                    color="red"
                />

            </div>

            {/* Company requirement */}

            {companies.length === 0 && (

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">

                    <div className="flex items-center gap-4">

                        <Building2
                            size={30}
                            className="text-amber-600"
                        />

                        <div>

                            <h3 className="font-bold text-amber-800">

                                Register a Company First

                            </h3>

                            <p className="mt-1 text-sm text-amber-700">

                                You need a company before publishing jobs.

                            </p>

                        </div>

                    </div>

                    <Link
                        to="/recruiter/companies"
                        className="rounded-xl bg-amber-600 px-5 py-3 font-semibold text-white"
                    >

                        Register Company

                    </Link>

                </div>

            )}

            {/* Search and Filters */}

            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 lg:grid-cols-[1fr_180px_220px]">

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">

                    <Search
                        size={20}
                        className="text-slate-400"
                    />

                    <input
                        aria-label="Search job postings"
                        placeholder="Search jobs, skills or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full py-3.5 outline-none"
                    />

                </div>

                <select
                    aria-label="Filter job status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none"
                >

                    <option value="all">All Statuses</option>

                    <option value="active">Active</option>

                    <option value="closed">Closed</option>

                </select>

                <select
                    aria-label="Filter company"
                    value={companyFilter}
                    onChange={(e) => setCompanyFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none"
                >

                    <option value="all">All Companies</option>

                    {companies.map((company) => (

                        <option
                            key={company.id}
                            value={company.id}
                        >

                            {company.company_name}

                        </option>

                    ))}

                </select>

            </div>

            {/* Results Heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <p className="font-medium text-slate-600">

                    Showing {filteredJobs.length} of {jobs.length} jobs

                </p>

                <button
                    onClick={fetchData}
                    disabled={busyId !== null}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50"
                >

                    <RefreshCw size={17} />

                    Refresh

                </button>

            </div>

            {/* Job Listings */}

            {jobs.length === 0 ? (

                <EmptyState
                    icon={BriefcaseBusiness}
                    title="No Job Postings Yet"
                    description="Publish your first job opportunity to start receiving applications."
                />

            ) : filteredJobs.length === 0 ? (

                <EmptyState
                    icon={Search}
                    title="No Matching Jobs"
                    description="Try changing your search or filters."
                />

            ) : (

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {filteredJobs.map((job) => (

                        <RecruiterJobCard
                            key={job.id}
                            job={job}
                            companyName={getCompanyName(job)}
                            onEdit={handleEdit}
                            onToggleStatus={handleToggleStatus}
                            busy={busyId !== null}
                        />

                    ))}

                </div>

            )}

            {/* Job Form */}

            {showForm && (

                <JobForm
                    companies={companies}
                    job={editingJob}
                    defaultCompanyId={defaultCompanyId}
                    onClose={handleCloseForm}
                    onSuccess={handleSuccess}
                />

            )}

        </div>

    );

};

export default ManageJobs;