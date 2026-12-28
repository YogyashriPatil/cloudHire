import { useEffect, useState } from "react";
import {
    useNavigate,
    useSearchParams
} from "react-router-dom";

import {
    Search,
    MapPin,
    BriefcaseBusiness,
    RefreshCw,
    X
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import { jobService } from "../../services/jobService";
import { savedJobService } from "../../services/savedJobService";
import { applicationService } from "../../services/applicationService";

import JobCard from "../../components/jobs/JobCard";
import JobDetailsModal from "../../components/jobs/JobDetailsModal";
import Loader from "../../components/common/Loader";

const Jobs = () => {

    const navigate = useNavigate();
    const { user } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();

    const searchQuery = searchParams.get("search") || "";
    const locationQuery = searchParams.get("location") || "";

    const [search, setSearch] = useState(searchQuery);
    const [location, setLocation] = useState(locationQuery);

    const [jobs, setJobs] = useState([]);
    const [savedIds, setSavedIds] = useState([]);
    const [appliedIds, setAppliedIds] = useState([]);

    const [selectedJob, setSelectedJob] = useState(null);

    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [savingId, setSavingId] = useState(null);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    const isSeeker = user?.role === "job_seeker";

    // Synchronize filters with the URL.

    useEffect(() => {

        setSearch(searchQuery);
        setLocation(locationQuery);

    }, [searchQuery, locationQuery]);

    // Fetch jobs whenever filters change.

    useEffect(() => {

        let cancelled = false;

        const fetchJobs = async () => {

            setLoading(true);
            setError("");

            try {

                const filters = {};

                if (searchQuery) {
                    filters.search = searchQuery;
                }

                if (locationQuery) {
                    filters.location = locationQuery;
                }

                const data = await jobService.getJobs(filters);

                if (!cancelled) {
                    setJobs(data.jobs || []);
                }

            } catch (error) {

                if (!cancelled) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to load jobs"
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }

        };

        fetchJobs();

        return () => {
            cancelled = true;
        };

    }, [searchQuery, locationQuery, retry]);

    // Fetch saved jobs and applications.

    useEffect(() => {

        let cancelled = false;

        setSavedIds([]);
        setAppliedIds([]);

        if (!isSeeker) {
            return;
        }

        const fetchUserData = async () => {

            try {

                const [savedData, applicationData] =
                    await Promise.all([

                        savedJobService.getSavedJobs(),

                        applicationService.getMyApplications()

                    ]);

                if (!cancelled) {

                    setSavedIds(
                        (savedData.jobs || []).map(
                            (job) => String(job.id)
                        )
                    );

                    setAppliedIds(
                        (applicationData.applications || []).map(
                            (app) => String(app.job_id)
                        )
                    );

                }

            } catch {

                if (!cancelled) {
                    toast.error("Could not load saved jobs or applications");
                }

            }

        };

        fetchUserData();

        return () => {
            cancelled = true;
        };

    }, [isSeeker, user?.id]);

    // Search handler.

    const handleSearch = (e) => {

        e.preventDefault();

        const params = {};

        if (search.trim()) {
            params.search = search.trim();
        }

        if (location.trim()) {
            params.location = location.trim();
        }

        setSearchParams(params);

    };

    // Clear filters.

    const clearFilters = () => {

        setSearch("");
        setLocation("");
        setSearchParams({});

    };

    // Save or unsave a job.

    const handleSave = async (jobId) => {

        if (!isSeeker || savingId !== null) {
            return;
        }

        const id = String(jobId);

        setSavingId(id);

        try {

            if (savedIds.includes(id)) {

                await savedJobService.removeSavedJob(jobId);

                setSavedIds((previous) =>
                    previous.filter((savedId) => savedId !== id)
                );

                toast.success("Job removed from saved jobs");

            } else {

                await savedJobService.saveJob(jobId);

                setSavedIds((previous) => [
                    ...previous,
                    id
                ]);

                toast.success("Job saved successfully");

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to update saved jobs"
            );

        } finally {

            setSavingId(null);

        }

    };

    // Apply for a job.

    const handleApply = async (jobId) => {

        if (!user) {

            navigate("/login");
            return;

        }

        if (!isSeeker || applying) {
            return;
        }

        const id = String(jobId);

        if (appliedIds.includes(id)) {
            return;
        }

        setApplying(true);

        try {

            await applicationService.applyForJob(jobId);

            setAppliedIds((previous) => [
                ...previous,
                id
            ]);

            toast.success("Application submitted successfully!");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to submit application"
            );

        } finally {

            setApplying(false);

        }

    };

    return (
        <div className="space-y-8">

            {/* Page heading */}

            <div>

                <h1 className="text-3xl font-bold text-slate-900">
                    Find Your Next Opportunity
                </h1>

                <p className="mt-2 text-slate-500">
                    Explore available jobs and take the next step in your career.
                </p>

            </div>

            {/* Search filters */}

            <form
                onSubmit={handleSearch}
                className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[1fr_1fr_auto]"
            >

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">

                    <Search size={21} className="text-slate-400" />

                    <input
                        type="text"
                        aria-label="Search jobs"
                        placeholder="Job title, skills or company"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full py-4 outline-none"
                    />

                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">

                    <MapPin size={21} className="text-slate-400" />

                    <input
                        type="text"
                        aria-label="Filter by location"
                        placeholder="Location or Remote"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full py-4 outline-none"
                    />

                </div>

                <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white hover:bg-indigo-700"
                >

                    <Search size={19} />

                    Search Jobs

                </button>

            </form>

            {/* Results heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <h2 className="text-lg font-semibold">

                    {loading
                        ? "Searching jobs..."
                        : error
                            ? "Job results unavailable"
                            : `${jobs.length} Jobs Found`}

                </h2>

                {(searchQuery || locationQuery) && (

                    <button
                        onClick={clearFilters}
                        className="flex items-center gap-2 rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-300"
                    >

                        <X size={17} />

                        Clear Filters

                    </button>

                )}

            </div>

            {/* Job results */}

            {loading ? (

                <Loader message="Finding opportunities..." />

            ) : error ? (

                <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center">

                    <p className="font-medium text-red-600">
                        {error}
                    </p>

                    <button
                        onClick={() => setRetry((value) => value + 1)}
                        className="mx-auto mt-4 flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white"
                    >
                        <RefreshCw size={18} />
                        Try Again
                    </button>

                </div>

            ) : jobs.length === 0 ? (

                <div className="rounded-2xl border border-slate-200 bg-white py-20 text-center">

                    <BriefcaseBusiness
                        size={50}
                        className="mx-auto text-slate-300"
                    />

                    <h3 className="mt-5 text-xl font-bold">
                        No Jobs Found
                    </h3>

                    <p className="mt-2 text-slate-500">
                        Try changing your search or location filters.
                    </p>

                    <button
                        onClick={clearFilters}
                        className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white"
                    >
                        Browse All Jobs
                    </button>

                </div>

            ) : (

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {jobs.map((job) => (

                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={savedIds.includes(String(job.id))}
                            isApplied={appliedIds.includes(String(job.id))}
                            canSave={isSeeker}
                            busy={savingId !== null}
                            onSave={handleSave}
                            onView={setSelectedJob}
                        />

                    ))}

                </div>

            )}

            {/* Job details modal */}

            {selectedJob && (

                <JobDetailsModal
                    job={selectedJob}
                    user={user}
                    applying={applying}
                    isApplied={appliedIds.includes(
                        String(selectedJob.id)
                    )}
                    onApply={handleApply}
                    onClose={() => setSelectedJob(null)}
                />

            )}

        </div>
    );
};

export default Jobs;