import { useRef, useState } from "react";

import {
    UploadCloud,
    FileText,
    CheckCircle2,
    ShieldCheck,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";

import { resumeService } from "../../services/resumeService";

const ResumeUpload = ({ resumePath, onUploaded }) => {

    const inputRef = useRef(null);

    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (e) => {

        const selectedFile = e.target.files?.[0];

        if (!selectedFile) {
            return;
        }

        setFile(null);

        if (selectedFile.type !== "application/pdf") {

            toast.error("Only PDF files are allowed");

            e.target.value = "";

            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {

            toast.error("Resume size must be less than 5 MB");

            e.target.value = "";

            return;
        }

        setFile(selectedFile);

    };

    const handleUpload = async () => {

        if (!file || uploading) {
            return;
        }

        setUploading(true);

        try {

            const data = await resumeService.uploadResume(file);

            onUploaded(data.resume_path);

            toast.success("Resume uploaded successfully!");

            setFile(null);

            if (inputRef.current) {
                inputRef.current.value = "";
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Resume upload failed"
            );

        } finally {

            setUploading(false);

        }

    };

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">

                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                    <FileText size={25} />
                </div>

                <div>

                    <h2 className="text-xl font-bold">
                        Resume Management
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Upload your latest professional resume.
                    </p>

                </div>

            </div>

            {resumePath && (

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">

                    <CheckCircle2
                        size={24}
                        className="shrink-0 text-green-600"
                    />

                    <div>

                        <p className="font-semibold text-green-700">
                            Resume Uploaded
                        </p>

                        <p className="text-sm text-green-600">
                            Your resume is ready for job applications.
                        </p>

                    </div>

                </div>

            )}

            <div className="mt-6 rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-8 text-center">

                <UploadCloud
                    size={48}
                    className="mx-auto text-indigo-500"
                />

                <h3 className="mt-4 font-semibold">

                    {resumePath
                        ? "Replace your resume"
                        : "Upload your resume"}

                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    PDF format only. Maximum size: 5 MB.
                </p>

                <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    disabled={uploading}
                    className="hidden"
                />

                <button
                    type="button"
                    disabled={uploading}
                    onClick={() => inputRef.current?.click()}
                    className="mt-5 rounded-xl border border-indigo-200 bg-white px-6 py-3 font-semibold text-indigo-600 hover:bg-indigo-50 disabled:opacity-50"
                >
                    Choose File
                </button>

            </div>

            {file && (

                <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-100 p-4">

                    <FileText
                        size={25}
                        className="shrink-0 text-indigo-600"
                    />

                    <div className="min-w-0 flex-1">

                        <p className="truncate font-medium">
                            {file.name}
                        </p>

                        <p className="text-xs text-slate-500">

                            {(file.size / 1024).toFixed(2)} KB

                        </p>

                    </div>

                </div>

            )}

            <button
                type="button"
                onClick={handleUpload}
                disabled={!file || uploading}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >

                {uploading ? (

                    <LoaderCircle
                        size={20}
                        className="animate-spin"
                    />

                ) : (

                    <UploadCloud size={20} />

                )}

                {uploading ? "Uploading..." : "Upload Resume"}

            </button>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">

                <ShieldCheck
                    size={18}
                    className="shrink-0 text-green-600"
                />

                Your resume is stored in private cloud storage.

            </div>

        </section>
    );
};

export default ResumeUpload;