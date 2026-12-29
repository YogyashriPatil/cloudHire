import { Link } from "react-router-dom";

import {
    Building2,
    Globe,
    BriefcaseBusiness,
    CalendarDays,
    ExternalLink,
    Plus
} from "lucide-react";

const getSafeWebsite = (website) => {

    try {

        const url = new URL(website);

        return ["http:", "https:"].includes(url.protocol)
            ? url.href
            : null;

    } catch {

        return null;

    }

};

const CompanyCard = ({
    company,
    totalJobs = 0,
    activeJobs = 0
}) => {

    const website = getSafeWebsite(company.website);

    return (

        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-lg">

            <div className="flex items-start justify-between">

                <div className="rounded-2xl bg-indigo-50 p-5 text-indigo-600">

                    <Building2 size={32} />

                </div>

                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">

                    Registered

                </span>

            </div>

            <h2 className="mt-5 break-words text-xl font-bold text-slate-900">

                {company.company_name}

            </h2>

            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-500">

                {company.description || "No description available."}

            </p>

            <div className="mt-5 space-y-3 text-sm text-slate-600">

                {website && (

                    <a
                        href={website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-indigo-600 hover:underline"
                    >

                        <Globe size={17} className="shrink-0" />

                        <span className="truncate">

                            {company.website}

                        </span>

                        <ExternalLink size={15} className="shrink-0" />

                    </a>

                )}

                <div className="flex items-center gap-2">

                    <CalendarDays size={17} />

                    Registered on{" "}

                    {company.created_at
                        ? new Date(
                            company.created_at
                        ).toLocaleDateString("en-IN")
                        : "Not specified"}

                </div>

            </div>

            <div className="my-6 grid grid-cols-2 gap-4">

                <div className="rounded-xl bg-slate-50 p-4">

                    <BriefcaseBusiness
                        size={20}
                        className="text-indigo-600"
                    />

                    <p className="mt-2 text-2xl font-bold">

                        {totalJobs}

                    </p>

                    <p className="mt-1 text-xs text-slate-500">

                        Total Jobs

                    </p>

                </div>

                <div className="rounded-xl bg-green-50 p-4">

                    <BriefcaseBusiness
                        size={20}
                        className="text-green-600"
                    />

                    <p className="mt-2 text-2xl font-bold text-green-700">

                        {activeJobs}

                    </p>

                    <p className="mt-1 text-xs text-green-600">

                        Active Jobs

                    </p>

                </div>

            </div>

            <div className="mt-auto">

                <Link
                    to={`/recruiter/jobs?company=${encodeURIComponent(company.id)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
                >

                    <Plus size={18} />

                    Post a Job

                </Link>

            </div>

        </article>

    );

};

export default CompanyCard;