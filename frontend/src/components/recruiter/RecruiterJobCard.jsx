import {
    BriefcaseBusiness,
    Building2,
    MapPin,
    CalendarDays,
    Pencil,
    Power,
    Users
} from "lucide-react";

import { Link } from "react-router-dom";

import StatusBadge from "../common/StatusBadge";

const RecruiterJobCard = ({
    job,
    companyName,
    onEdit,
    onToggleStatus,
    busy
}) => {

    const isActive = job.status === "active";

    return (

        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md">

            <div className="flex items-start justify-between gap-3">

                <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">

                    <BriefcaseBusiness size={28} />

                </div>

                <StatusBadge status={job.status} />

            </div>

            <h2 className="mt-5 break-words text-xl font-bold">

                {job.title}

            </h2>

            <div className="mt-4 space-y-3 text-sm text-slate-500">

                <div className="flex items-center gap-2">

                    <Building2 size={17} />

                    {companyName}

                </div>

                <div className="flex items-center gap-2">

                    <MapPin size={17} />

                    {job.location || "Not specified"}

                </div>

                <div className="flex items-center gap-2">

                    <CalendarDays size={17} />

                    {job.created_at
                        ? new Date(job.created_at)
                            .toLocaleDateString("en-IN")
                        : "Not specified"}

                </div>

                <p className="font-semibold text-green-600">

                    {job.salary || "Salary not disclosed"}

                </p>

            </div>

            <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-slate-600">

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
                            className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600"
                        >

                            {skill}

                        </span>

                    ))}

            </div>

            <div className="mt-auto space-y-3">

                <Link
                    to={`/recruiter/candidates?company=${encodeURIComponent(companyName)}&job=${encodeURIComponent(job.title)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
                >

                    <Users size={18} />

                    View Candidates

                </Link>

                <div className="grid grid-cols-2 gap-3">

                    <button
                        disabled={busy}
                        onClick={() => onEdit(job)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                    >

                        <Pencil size={17} />

                        Edit Job

                    </button>

                    <button
                        disabled={busy}
                        onClick={() => onToggleStatus(job)}
                        className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold disabled:opacity-50 ${
                            isActive
                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                : "bg-green-50 text-green-600 hover:bg-green-100"
                        }`}
                    >

                        <Power size={17} />

                        {isActive ? "Close Job" : "Reopen Job"}

                    </button>

                </div>

            </div>

        </article>

    );

};

export default RecruiterJobCard;