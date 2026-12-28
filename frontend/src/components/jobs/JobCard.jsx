import {
    Building2,
    MapPin,
    Bookmark,
    ArrowRight,
    CalendarDays,
    CheckCircle2
} from "lucide-react";

const JobCard = ({
    job,
    isSaved = false,
    isApplied = false,
    onSave,
    onView,
    canSave = false,
    busy = false
}) => {

    return (
        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-lg">

            <div className="flex items-start justify-between">

                <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">
                    <Building2 size={28} />
                </div>

                {canSave && (
                    <button
                        disabled={busy}
                        onClick={() => onSave(job.id)}
                        aria-label={isSaved ? "Remove saved job" : "Save job"}
                        aria-pressed={isSaved}
                        className={`rounded-xl border p-3 transition disabled:opacity-50 ${
                            isSaved
                                ? "border-indigo-200 bg-indigo-50 text-indigo-600"
                                : "border-slate-200 text-slate-400 hover:text-indigo-600"
                        }`}
                    >
                        <Bookmark
                            size={20}
                            fill={isSaved ? "currentColor" : "none"}
                        />
                    </button>
                )}

            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
                {job.title}
            </h2>

            <p className="mt-2 text-sm font-medium text-slate-500">
                {job.company_name}
            </p>

            <div className="mt-5 space-y-3 text-sm text-slate-600">

                <div className="flex items-center gap-2">
                    <MapPin size={17} />
                    {job.location || "Not specified"}
                </div>

                <div className="flex items-center gap-2">
                    <CalendarDays size={17} />
                    {job.created_at
                        ? new Date(job.created_at).toLocaleDateString("en-IN")
                        : "Recently posted"}
                </div>

                <p className="font-semibold text-green-600">
                    {job.salary || "Salary not disclosed"}
                </p>

            </div>

            <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-slate-500">
                {job.description}
            </p>

            <div className="my-5 flex flex-wrap gap-2">

                {String(job.skills || "")
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean)
                    .slice(0, 5)
                    .map((skill, index) => (

                        <span
                            key={`${skill}-${index}`}
                            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                            {skill}
                        </span>

                    ))}

            </div>

            <div className="mt-auto">

                {isApplied && (
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-green-600">
                        <CheckCircle2 size={17} />
                        Already Applied
                    </div>
                )}

                <button
                    onClick={() => onView(job)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
                >
                    View Details
                    <ArrowRight size={18} />
                </button>

            </div>

        </article>
    );
};

export default JobCard;