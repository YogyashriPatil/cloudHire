import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const RecruiterSection = () => {

    const benefits = [
        "Create and manage job postings",
        "Access candidate applications",
        "Review candidate resumes",
        "Shortlist and select candidates"
    ];

    return (
        <section id="recruiters" className="bg-white px-6 py-24">

            <div className="mx-auto max-w-7xl rounded-3xl bg-indigo-600 p-10 text-white md:p-20">

                <div className="grid items-center gap-12 md:grid-cols-2">

                    <div>

                        <span className="text-sm font-semibold uppercase tracking-widest text-indigo-200">
                            For Recruiters
                        </span>

                        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
                            Find the right talent.
                            Hire smarter.
                        </h2>

                        <p className="mt-6 leading-relaxed text-indigo-100">
                            Simplify your recruitment workflow with
                            CloudHire's centralized hiring platform.
                        </p>

                        <Link
                            to="/register?role=recruiter"
                            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-semibold text-indigo-600 transition hover:bg-indigo-50"
                        >
                            Start Hiring
                            <ArrowRight size={20} />
                        </Link>

                    </div>

                    <div className="space-y-4">

                        {benefits.map((benefit) => (

                            <div
                                key={benefit}
                                className="flex items-center gap-4 rounded-xl border border-white/20 bg-white/10 p-5"
                            >

                                <CheckCircle2 size={24} />

                                <span>{benefit}</span>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default RecruiterSection;