import {
    Mail,
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    FileText,
    ArrowRight
} from "lucide-react";

import StatusBadge from "../common/StatusBadge";

const CandidateCard = ({
    candidate,
    onView
}) => {

    const initials = String(
        candidate.candidate_name || "Candidate"
    )
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((name) => name[0])
        .join("")
        .toUpperCase();

    return (

        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md">

            <div className="flex items-start justify-between gap-3">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-600">

                    {initials}

                </div>

                <StatusBadge status={candidate.status} />

            </div>

            <h2 className="mt-5 break-words text-xl font-bold">

                {candidate.candidate_name}

            </h2>

            <div className="mt-4 space-y-3 text-sm text-slate-500">

                <div className="flex items-center gap-2">

                    <Mail size={17} className="shrink-0" />

                    <span className="break-all">

                        {candidate.candidate_email}

                    </span>

                </div>

                <div className="flex items-center gap-2">

                    <BriefcaseBusiness size={17} />

                    {candidate.job_title}

                </div>

                <div className="flex items-center gap-2">

                    <Building2 size={17} />

                    {candidate.company_name}

                </div>

                <div className="flex items-center gap-2">

                    <CalendarDays size={17} />

                    Applied on{" "}

                    {new Date(
                        candidate.applied_at
                    ).toLocaleDateString("en-IN")}

                </div>

            </div>

            <div className={`my-6 flex items-center gap-3 rounded-xl p-4 text-sm font-medium ${
                candidate.resume_url
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-700"
            }`}>

                <FileText size={20} />

                {candidate.resume_url
                    ? "Resume Available"
                    : "Resume Not Available"}

            </div>

            <button
                onClick={() => onView(candidate)}
                className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
            >

                Review Application

                <ArrowRight size={18} />

            </button>

        </article>

    );

};

export default CandidateCard;