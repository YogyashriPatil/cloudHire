import { useEffect, useRef, useState } from "react";

import {
    Building2,
    Globe,
    X,
    LoaderCircle,
    Plus
} from "lucide-react";

import toast from "react-hot-toast";

import { companyService } from "../../services/companyService";

const CompanyForm = ({ onClose, onSuccess }) => {

    const dialogRef = useRef(null);

    const [formData, setFormData] = useState({
        company_name: "",
        description: "",
        website: ""
    });

    const [loading, setLoading] = useState(false);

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

        const companyName = formData.company_name.trim();
        const description = formData.description.trim();
        const website = formData.website.trim();

        if (!companyName || !description) {

            toast.error("Please fill all required fields");

            return;

        }

        if (website) {

            try {

                const url = new URL(website);

                if (!["http:", "https:"].includes(url.protocol)) {
                    throw new Error("Invalid protocol");
                }

            } catch {

                toast.error("Enter a valid company website URL");

                return;

            }

        }

        setLoading(true);

        try {

            await companyService.createCompany({

                company_name: companyName,
                description,
                website

            });

            toast.success("Company registered successfully!");

            onSuccess();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to register company"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <dialog
            ref={dialogRef}
            aria-labelledby="company-form-title"
            onCancel={(e) => {
                e.preventDefault();

                if (!loading) {
                    onClose();
                }
            }}
            className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl backdrop:bg-black/60 md:p-8"
        >

            <div className="flex items-start justify-between">

                <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">

                    <Building2 size={30} />

                </div>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Close company form"
                    className="rounded-xl bg-slate-100 p-2 hover:bg-slate-200 disabled:opacity-50"
                >

                    <X size={22} />

                </button>

            </div>

            <h2
                id="company-form-title"
                className="mt-5 text-2xl font-bold"
            >

                Register Company

            </h2>

            <p className="mt-2 text-sm text-slate-500">

                Add your company to start publishing job opportunities.

            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-6"
            >

                <div>

                    <label
                        htmlFor="company_name"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Company Name *

                    </label>

                    <input
                        id="company_name"
                        name="company_name"
                        value={formData.company_name}
                        onChange={handleChange}
                        placeholder="Enter company name"
                        maxLength={150}
                        required
                        disabled={loading}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3.5 outline-none focus:border-indigo-500"
                    />

                </div>

                <div>

                    <label
                        htmlFor="description"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Company Description *

                    </label>

                    <textarea
                        id="description"
                        name="description"
                        rows={5}
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your company, services and work culture..."
                        maxLength={2000}
                        required
                        disabled={loading}
                        className="w-full resize-y rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
                    />

                </div>

                <div>

                    <label
                        htmlFor="website"
                        className="mb-2 block text-sm font-semibold"
                    >

                        Company Website

                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500">

                        <Globe
                            size={20}
                            className="shrink-0 text-slate-400"
                        />

                        <input
                            id="website"
                            type="url"
                            name="website"
                            value={formData.website}
                            onChange={handleChange}
                            placeholder="https://example.com"
                            disabled={loading}
                            className="w-full py-3.5 outline-none"
                        />

                    </div>

                </div>

                <div className="flex gap-3">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 rounded-xl border border-slate-300 py-3.5 font-semibold text-slate-600 hover:bg-slate-100"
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

                            <Plus size={20} />

                        )}

                        {loading ? "Registering..." : "Register Company"}

                    </button>

                </div>

            </form>

        </dialog>

    );

};

export default CompanyForm;