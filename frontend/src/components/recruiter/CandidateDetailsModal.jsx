import { useEffect, useRef, useState } from "react";

import {
    X,
    Mail,
    Building2,
    BriefcaseBusiness,
    CalendarDays,
    FileText,
    ExternalLink,
    LoaderCircle,
    Save,
    ShieldCheck
} from "lucide-react";

import toast from "react-hot-toast";

import { resumeService } from "../../services/resumeService";
import { applicationService } from "../../services/applicationService";

import StatusBadge from "../common/StatusBadge";

const CandidateDetailsModal = ({
    candidate,
    onClose,
    onStatusUpdated
}) => {

    const dialogRef = useRef(null);

    const [status, setStatus] = useState(candidate.status);

    const [saving, setSaving] = useState(false);
    const [resumeLoading, setResumeLoading] = useState(false);

    const applicationId =
        candidate.application_id || candidate.id;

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

    const handleViewResume = async () => {

        if (resumeLoading) return;

        if (!candidate.resume_url) {

            toast.error("Resume is not available");

            return;

        }

        // Open a tab before the asynchronous request
        // to avoid browser popup blocking.

        const resumeTab = window.open("about:blank", "_blank");

        if (!resumeTab) {

            toast.error("Please allow browser popups");

            return;

        }

        resumeTab.opener = null;

        setResumeLoading(true);

        try {

            const data =
                await resumeService.getApplicationResume(
                    applicationId
                );

            if (!data.resume_url) {

                throw new Error("Resume URL not received");

            }

            const url = new URL(data.resume_url);

            if (url.protocol !== "https:") {

                throw new Error("Invalid resume URL");

            }

            resumeTab.location.replace(url.href);

        } catch (error) {

            resumeTab.close();

            toast.error(
                error.response?.data?.message ||
                "Failed to open resume"
            );

        } finally {

            setResumeLoading(false);

        }

    };

    const handleUpdateStatus = async () => {

        if (saving || status === candidate.status) {

            return;

        }

        const confirmed = window.confirm(
            `Change application status to "${status}"? The candidate will receive a notification.`
        );

        if (!confirmed) return;

        setSaving(true);

        try {

            await applicationService.updateApplicationStatus(
                applicationId,
                status
            );

            onStatusUpdated(applicationId, status);

            toast.success(
                "Application status updated successfully!"
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update application status"
            );

        } finally {

            setSaving(false);

        }

    };

    return (

        <dialog
            ref={dialogRef}
            aria-labelledby="candidate-details-title"
            onCancel={(e) => {

                e.preventDefault();

                if (!saving && !resumeLoading) {

                    onClose();

                }

            }}
            className="fixed inset-0 m-auto max-h-[90vh] w-[94%] max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl backdrop:bg-black/60 md:p-8"
        >

            <div className="flex items-start justify-between gap-4">

                <div>

                    <p className="text-sm font-semibold text-indigo-600">

                        APPLICATION REVIEW

                    </p>

                    <h2
                        id="candidate-details-title"
                        className="mt-2 text-2xl font-bold"
                    >

                        {candidate.candidate_name}

                    </h2>

                    <div className="mt-3">

                        <StatusBadge status={candidate.status} />

                    </div>

                </div>

                <button
                    onClick={onClose}
                    disabled={saving || resumeLoading}
                    aria-label="Close candidate details"
                    className="rounded-xl bg-slate-100 p-2 hover:bg-slate-200 disabled:opacity-50"
                >

                    <X size={22} />

                </button>

            </div>

            {/* Candidate information */}

            <section className="mt-7 rounded-2xl bg-slate-50 p-5">

                <h3 className="mb-5 font-bold">

                    Candidate Information

                </h3>

                <div className="space-y-5">

                    {[
                        {
                            icon: Mail,
                            label: "Email Address",
                            value: candidate.candidate_email
                        },
                        {
                            icon: BriefcaseBusiness,
                            label: "Applied Position",
                            value: candidate.job_title
                        },
                        {
                            icon: Building2,
                            label: "Company",
                            value: candidate.company_name
                        },
                        {
                            icon: CalendarDays,
                            label: "Application Date",
                            value: new Date(
                                candidate.applied_at
                            ).toLocaleString("en-IN")
                        }
                    ].map(({ icon: Icon, label, value }) => (

                        <div
                            key={label}
                            className="flex items-center gap-4"
                        >

                            <div className="rounded-xl bg-white p-3 text-indigo-600">

                                <Icon size={20} />

                            </div>

                            <div className="min-w-0">

                                <p className="text-xs text-slate-500">

                                    {label}

                                </p>

                                <p className="mt-1 break-words font-semibold">

                                    {value || "Not available"}

                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* Resume section */}

            <section className="mt-6 rounded-2xl border border-slate-200 p-5">

                <div className="flex items-center gap-3">

                    <FileText
                        size={24}
                        className="text-indigo-600"
                    />

                    <h3 className="font-bold">

                        Candidate Resume

                    </h3>

                </div>

                {candidate.resume_url ? (

                    <>

                        <p className="mt-3 text-sm text-slate-500">

                            Review the PDF resume submitted with this application.

                        </p>

                        <button
                            onClick={handleViewResume}
                            disabled={resumeLoading}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                        >

                            {resumeLoading ? (

                                <LoaderCircle
                                    size={19}
                                    className="animate-spin"
                                />

                            ) : (

                                <ExternalLink size={19} />

                            )}

                            {resumeLoading
                                ? "Opening Resume..."
                                : "View PDF Resume"}

                        </button>

                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">

                            <ShieldCheck
                                size={17}
                                className="text-green-600"
                            />

                            Secure resume access. The temporary link expires in 5 minutes.

                        </div>

                    </>

                ) : (

                    <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-700">

                        No resume was submitted with this application.

                    </p>

                )}

            </section>

            {/* Status management */}

            <section className="mt-6 rounded-2xl border border-slate-200 p-5">

                <h3 className="font-bold">

                    Update Application Status

                </h3>

                <p className="mt-2 text-sm text-slate-500">

                    The candidate will be notified when their application status changes.

                </p>

                <select
                    aria-label="Application status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    disabled={saving}
                    className="mt-5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 outline-none focus:border-indigo-500"
                >

                    <option value="pending">Pending</option>

                    <option value="shortlisted">Shortlisted</option>

                    <option value="selected">Selected</option>

                    <option value="rejected">Rejected</option>

                </select>

                <button
                    onClick={handleUpdateStatus}
                    disabled={saving || status === candidate.status}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >

                    {saving ? (

                        <LoaderCircle
                            size={19}
                            className="animate-spin"
                        />

                    ) : (

                        <Save size={19} />

                    )}

                    {saving ? "Updating..." : "Update Status"}

                </button>

            </section>

        </dialog>

    );

};

export default CandidateDetailsModal;