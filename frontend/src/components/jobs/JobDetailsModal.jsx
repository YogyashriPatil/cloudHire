import { useEffect, useRef } from "react";
import {
    X,
    Building2,
    MapPin,
    CheckCircle2,
    Send
} from "lucide-react";

const JobDetailsModal = ({
    job,
    onClose,
    onApply,
    isApplied,
    applying,
    user
}) => {

    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (dialog && !dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog?.open) {
                dialog.close();
            }
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="job-details-title"
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl backdrop:bg-black/60 md:p-8"
        >

            <div className="flex items-start justify-between gap-4">

                <div className="rounded-2xl bg-indigo-50 p-4 text-indigo-600">
                    <Building2 size={32} />
                </div>

                <button
                    onClick={onClose}
                    aria-label="Close job details"
                    className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                >
                    <X size={23} />
                </button>

            </div>

            <h2
                id="job-details-title"
                className="mt-5 text-3xl font-bold"
            >
                {job.title}
            </h2>

            <p className="mt-2 text-slate-500">
                {job.company_name}
            </p>

            <div className="mt-5 flex flex-wrap gap-5">

                <span className="flex items-center gap-2 text-slate-600">
                    <MapPin size={18} />
                    {job.location || "Not specified"}
                </span>

                <span className="font-semibold text-green-600">
                    {job.salary || "Salary not disclosed"}
                </span>

            </div>

            <div className="my-7 border-t border-slate-200" />

            <h3 className="text-xl font-bold">
                Job Description
            </h3>

            <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed text-slate-600">
                {job.description || "No description available."}
            </p>

            <h3 className="mt-8 text-xl font-bold">
                Required Skills
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">

                {String(job.skills || "")
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean)
                    .map((skill, index) => (

                        <span
                            key={`${skill}-${index}`}
                            className="rounded-lg bg-indigo-50 px-4 py-2 text-sm text-indigo-600"
                        >
                            {skill}
                        </span>

                    ))}

                {!job.skills && (
                    <p className="text-sm text-slate-500">
                        No specific skills listed.
                    </p>
                )}

            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">

                {isApplied ? (

                    <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 p-4 font-semibold text-green-600">
                        <CheckCircle2 size={21} />
                        Application Already Submitted
                    </div>

                ) : job.status === "closed" ? (

                    <div className="rounded-xl bg-amber-50 p-4 text-center font-semibold text-amber-700">

                        This job is no longer accepting applications.

                    </div>

                ) : user?.role === "recruiter" ? (

                    <p className="text-center text-sm text-slate-500">
                        Only job seeker accounts can apply for jobs.
                    </p>

                ) : (

                    <button
                        disabled={applying}
                        onClick={() => onApply(job.id)}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 py-4 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >
                        <Send size={19} />

                        {applying
                            ? "Submitting Application..."
                            : user
                                ? "Apply Now"
                                : "Sign In to Apply"}
                    </button>

                )}

            </div>

        </dialog>
    );
};

export default JobDetailsModal;