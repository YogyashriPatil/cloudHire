import { useEffect, useRef, useState } from "react";

import {
    BriefcaseBusiness,
    X,
    Save,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";
import { jobService } from "../../services/jobService";

const JobForm = ({
    companies,
    job,
    defaultCompanyId,
    onClose,
    onSuccess
}) => {

    const dialogRef = useRef(null);

    const isEditing = Boolean(job);

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        company_id: String(
            job?.company_id ||
            defaultCompanyId ||
            companies[0]?.id ||
            ""
        ),

        title: job?.title || "",
        description: job?.description || "",
        location: job?.location || "",
        salary: job?.salary || "",
        skills: job?.skills || ""

    });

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

    const handleChange = (e) => {

        setFormData((previous) => ({

            ...previous,

            [e.target.name]: e.target.value

        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (loading) return;

        const payload = {

            title: formData.title.trim(),
            description: formData.description.trim(),
            location: formData.location.trim(),
            salary: String(formData.salary).trim(),
            skills: String(formData.skills).trim()

        };

        if (
            !formData.company_id ||
            !payload.title ||
            !payload.description ||
            !payload.location ||
            !payload.skills
        ) {

            toast.error("Please fill all required fields");

            return;

        }

        setLoading(true);

        try {

            if (isEditing) {

                await jobService.updateJob(
                    job.id,
                    payload
                );

                toast.success("Job updated successfully!");

            } else {

                await jobService.createJob({

                    ...payload,

                    company_id: formData.company_id

                });

                toast.success("Job published successfully!");

            }

            onSuccess();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to save job"
            );

        } finally {

            setLoading(false);

        }

    };

    const inputClass =
        "w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 disabled:bg-slate-100";

    return (

        <dialog
            ref={dialogRef}
            aria-labelledby="job-form-title"
            onCancel={(e) => {

                e.preventDefault();

                if (!loading) onClose();

            }}
            className="fixed inset-0 m-auto max-h-[90vh] w-[94%] max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl backdrop:bg-black/60 md:p-8"
        >

            <div className="flex items-start justify-between">

                <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">

                    <BriefcaseBusiness size={30} />

                </div>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Close job form"
                    className="rounded-xl bg-slate-100 p-2 hover:bg-slate-200"
                >

                    <X size={22} />

                </button>

            </div>

            <h2
                id="job-form-title"
                className="mt-5 text-2xl font-bold"
            >

                {isEditing ? "Edit Job Posting" : "Post a New Job"}

            </h2>

            <p className="mt-2 text-sm text-slate-500">

                {isEditing
                    ? "Update your existing job opportunity."
                    : "Create a new opportunity for talented candidates."}

            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
            >

                <div>

                    <label
                        htmlFor="company_id"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Select Company *

                    </label>

                    <select
                        id="company_id"
                        name="company_id"
                        value={formData.company_id}
                        onChange={handleChange}
                        disabled={loading || isEditing}
                        required
                        className={inputClass}
                    >

                        <option value="">Select a company</option>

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

                <div>

                    <label
                        htmlFor="title"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Job Title *

                    </label>

                    <input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Full Stack Developer"
                        required
                        disabled={loading}
                        className={inputClass}
                    />

                </div>

                <div className="grid gap-5 md:grid-cols-2">

                    <div>

                        <label
                            htmlFor="location"
                            className="mb-2 block text-sm font-semibold"
                        >

                            Job Location *

                        </label>

                        <input
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Pune / Remote"
                            required
                            disabled={loading}
                            className={inputClass}
                        />

                    </div>

                    <div>

                        <label
                            htmlFor="salary"
                            className="mb-2 block text-sm font-semibold"
                        >

                            Salary

                        </label>

                        <input
                            id="salary"
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                            placeholder="4 - 6 LPA"
                            disabled={loading}
                            className={inputClass}
                        />

                    </div>

                </div>

                <div>

                    <label
                        htmlFor="skills"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Required Skills *

                    </label>

                    <textarea
                        id="skills"
                        name="skills"
                        rows={3}
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="React, Node.js, PostgreSQL, Docker"
                        required
                        disabled={loading}
                        className={inputClass}
                    />

                    <p className="mt-2 text-xs text-slate-500">

                        Separate skills using commas.

                    </p>

                </div>

                <div>

                    <label
                        htmlFor="description"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Job Description *

                    </label>

                    <textarea
                        id="description"
                        name="description"
                        rows={7}
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe responsibilities, qualifications and requirements..."
                        required
                        disabled={loading}
                        className={inputClass}
                    />

                </div>

                <div className="flex gap-3 pt-3">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 rounded-xl border border-slate-300 py-3.5 font-semibold hover:bg-slate-100"
                    >

                        Cancel

                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >

                        {loading ? (

                            <LoaderCircle
                                size={20}
                                className="animate-spin"
                            />

                        ) : (

                            <Save size={20} />

                        )}

                        {loading
                            ? "Saving..."
                            : isEditing
                                ? "Update Job"
                                : "Publish Job"}

                    </button>

                </div>

            </form>

        </dialog>

    );

};

export default JobForm;