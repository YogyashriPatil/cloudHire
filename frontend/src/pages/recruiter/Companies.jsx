import { useEffect, useState } from "react";

import {
    Building2,
    Plus,
    Search,
    RefreshCw,
    BriefcaseBusiness,
    CheckCircle2
} from "lucide-react";

import { companyService } from "../../services/companyService";
import { jobService } from "../../services/jobService";

import CompanyCard from "../../components/recruiter/CompanyCard";
import CompanyForm from "../../components/recruiter/CompanyForm";

import StatCard from "../../components/dashboard/StatCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const Companies = () => {

    const [companies, setCompanies] = useState([]);
    const [jobs, setJobs] = useState([]);

    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCompanies = async () => {

        setLoading(true);
        setError("");

        try {

            const [companyData, jobData] =
                await Promise.all([

                    companyService.getMyCompanies(),

                    jobService.getMyJobs()

                ]);

            setCompanies(companyData.companies || []);
            setJobs(jobData.jobs || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load companies"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchCompanies();

    }, []);

    const handleCompanyCreated = () => {

        setShowForm(false);

        fetchCompanies();

    };

    const filteredCompanies = companies
        .filter((company) => {

            const keyword = search.trim().toLowerCase();

            return [

                company.company_name,
                company.description,
                company.website

            ].some((value) =>

                String(value || "")
                    .toLowerCase()
                    .includes(keyword)

            );

        })
        .sort((a, b) =>

            new Date(b.created_at) -
            new Date(a.created_at)

        );

    const activeJobs = jobs.filter(
        (job) => job.status === "active"
    ).length;

    if (loading) {

        return <Loader message="Loading companies..." />;

    }

    if (error) {

        return (

            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="font-medium text-red-600">

                    {error}

                </p>

                <button
                    onClick={fetchCompanies}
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

                        My Companies

                    </h1>

                    <p className="mt-2 text-slate-500">

                        Manage your companies and recruitment activities.

                    </p>

                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white hover:bg-indigo-700"
                >

                    <Plus size={21} />

                    Register Company

                </button>

            </div>

            {/* Statistics */}

            <div className="grid gap-5 md:grid-cols-3">

                <StatCard
                    title="Total Companies"
                    value={companies.length}
                    icon={Building2}
                    color="indigo"
                />

                <StatCard
                    title="Total Job Postings"
                    value={jobs.length}
                    icon={BriefcaseBusiness}
                    color="blue"
                />

                <StatCard
                    title="Active Job Postings"
                    value={activeJobs}
                    icon={CheckCircle2}
                    color="green"
                />

            </div>

            {/* Company search */}

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5">

                <Search
                    size={22}
                    className="text-slate-400"
                />

                <input
                    type="text"
                    aria-label="Search companies"
                    placeholder="Search your companies..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full py-4 outline-none"
                />

            </div>

            {/* Results heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <p className="font-medium text-slate-600">

                    Showing {filteredCompanies.length} of{" "}

                    {companies.length} companies

                </p>

                <button
                    onClick={fetchCompanies}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-100"
                >

                    <RefreshCw size={17} />

                    Refresh

                </button>

            </div>

            {/* Companies */}

            {companies.length === 0 ? (

                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">

                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-indigo-50">

                        <Building2
                            size={45}
                            className="text-indigo-400"
                        />

                    </div>

                    <h2 className="mt-6 text-xl font-bold">

                        No Companies Registered

                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-slate-500">

                        Register your first company to start publishing
                        jobs and receiving applications.

                    </p>

                    <button
                        onClick={() => setShowForm(true)}
                        className="mx-auto mt-6 flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white"
                    >

                        <Plus size={20} />

                        Register Your First Company

                    </button>

                </div>

            ) : filteredCompanies.length === 0 ? (

                <EmptyState
                    icon={Search}
                    title="No Matching Companies"
                    description="Try searching with another company name."
                />

            ) : (

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {filteredCompanies.map((company) => {

                        const companyJobs = jobs.filter(

                            (job) =>
                                String(job.company_id) ===
                                String(company.id)

                        );

                        return (

                            <CompanyCard
                                key={company.id}
                                company={company}
                                totalJobs={companyJobs.length}
                                activeJobs={
                                    companyJobs.filter(
                                        (job) =>
                                            job.status === "active"
                                    ).length
                                }
                            />

                        );

                    })}

                </div>

            )}

            {/* Company registration modal */}

            {showForm && (

                <CompanyForm
                    onClose={() => setShowForm(false)}
                    onSuccess={handleCompanyCreated}
                />

            )}

        </div>

    );

};

export default Companies;