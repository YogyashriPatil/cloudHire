import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Bookmark,
    Search,
    RefreshCw
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import { savedJobService } from "../../services/savedJobService";
import { applicationService } from "../../services/applicationService";

import JobCard from "../../components/jobs/JobCard";
import JobDetailsModal from "../../components/jobs/JobDetailsModal";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const SavedJobs = () => {

    const { user } = useAuth();

    const [jobs, setJobs] = useState([]);
    const [appliedIds, setAppliedIds] = useState([]);

    const [search, setSearch] = useState("");
    const [selectedJob, setSelectedJob] = useState(null);

    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [removingId, setRemovingId] = useState(null);
    const [error, setError] = useState("");

    const fetchSavedJobs = async () => {

        setLoading(true);
        setError("");

        try {

            const [savedData, applicationData] =
                await Promise.all([

                    savedJobService.getSavedJobs(),

                    applicationService.getMyApplications()

                ]);

            setJobs(savedData.jobs || []);

            setAppliedIds(
                (applicationData.applications || [])
                    .map((app) => String(app.job_id))
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load saved jobs"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchSavedJobs();

    }, []);

    const handleRemove = async (jobId) => {

        if (removingId !== null) {
            return;
        }

        setRemovingId(String(jobId));

        try {

            await savedJobService.removeSavedJob(jobId);

            setJobs((previous) =>

                previous.filter(
                    (job) =>
                        String(job.id) !== String(jobId)
                )

            );

            toast.success("Job removed from saved jobs");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to remove saved job"
            );

        } finally {

            setRemovingId(null);

        }

    };

    const handleApply = async (jobId) => {

        const id = String(jobId);

        if (applying || appliedIds.includes(id)) {
            return;
        }

        const job = jobs.find(
            (item) => String(item.id) === id
        );

        if (job?.status === "closed") {

            toast.error("This job is no longer accepting applications");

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
                "Failed to submit application"
            );

        } finally {

            setApplying(false);

        }

    };

    const filteredJobs = jobs.filter((job) => {

        const keyword = search.trim().toLowerCase();

        return [

            job.title,
            job.company_name,
            job.location,
            job.skills

        ].some((value) =>

            String(value || "")
                .toLowerCase()
                .includes(keyword)

        );

    });

    if (loading) {

        return <Loader message="Loading saved jobs..." />;

    }

    if (error) {

        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchSavedJobs}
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

            {/* Heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">
                        Saved Jobs
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Keep track of opportunities you are interested in.
                    </p>

                </div>

                <Link
                    to="/seeker/jobs"
                    className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
                >

                    Explore More Jobs

                </Link>

            </div>

            {/* Saved jobs banner */}

            <section className="rounded-3xl bg-linear-to-r from-indigo-600 to-violet-700 p-8 text-white">

                <div className="flex items-center gap-5">

                    <div className="rounded-2xl bg-white/20 p-5">

                        <Bookmark size={35} />

                    </div>

                    <div>

                        <p className="text-indigo-200">
                            Your Saved Opportunities
                        </p>

                        <h2 className="mt-2 text-4xl font-bold">

                            {jobs.length}

                        </h2>

                    </div>

                </div>

            </section>

            {/* Search */}

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5">

                <Search
                    size={22}
                    className="text-slate-400"
                />

                <input
                    type="text"
                    aria-label="Search saved jobs"
                    placeholder="Search your saved jobs..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="w-full py-4 outline-none"
                />

            </div>

            {/* Saved jobs results */}

            {jobs.length === 0 ? (

                <EmptyState
                    icon={Bookmark}
                    title="No Saved Jobs Yet"
                    description="Bookmark jobs that interest you and return to them whenever you are ready to apply."
                    actionText="Discover Jobs"
                    actionLink="/seeker/jobs"
                />

            ) : filteredJobs.length === 0 ? (

                <EmptyState
                    icon={Search}
                    title="No Matching Jobs"
                    description="Try searching with another keyword."
                />

            ) : (

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {filteredJobs.map((job) => (

                        <div
                            key={job.id}
                            className="flex flex-col gap-2"
                        >

                            {job.status === "closed" && (

                                <div className="rounded-lg bg-amber-100 p-3 text-center text-sm font-semibold text-amber-700">

                                    Applications Closed

                                </div>

                            )}

                            <JobCard
                                job={job}
                                isSaved={true}
                                isApplied={appliedIds.includes(
                                    String(job.id)
                                )}
                                canSave={true}
                                busy={removingId !== null}
                                onSave={handleRemove}
                                onView={setSelectedJob}
                            />

                        </div>

                    ))}

                </div>

            )}

            {/* Job details */}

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

export default SavedJobs;