import {
    Search,
    FileText,
    Bookmark,
    Bell,
    Users,
    ChartNoAxesCombined
} from "lucide-react";

const features = [
    {
        icon: Search,
        title: "Smart Job Search",
        description:
            "Discover relevant job opportunities using keyword and location filters."
    },
    {
        icon: FileText,
        title: "Resume Management",
        description:
            "Upload and manage your resumes using private cloud storage."
    },
    {
        icon: Bookmark,
        title: "Save Opportunities",
        description:
            "Bookmark interesting jobs and apply whenever you are ready."
    },
    {
        icon: Bell,
        title: "Application Updates",
        description:
            "Receive notifications whenever your application status changes."
    },
    {
        icon: Users,
        title: "Recruiter Dashboard",
        description:
            "Post job openings, manage candidates and simplify recruitment."
    },
    {
        icon: ChartNoAxesCombined,
        title: "Application Tracking",
        description:
            "Track your applications from submission to final selection."
    }
];

const Features = () => {
    return (
        <section id="features" className="bg-slate-50 px-6 py-24">

            <div className="mx-auto max-w-7xl">

                <div className="mb-16 text-center">

                    <span className="font-semibold uppercase tracking-widest text-indigo-600">
                        Platform Features
                    </span>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                        Everything you need to succeed
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-slate-500">
                        A complete recruitment platform designed for
                        job seekers and recruiters.
                    </p>

                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {features.map(({ icon: Icon, title, description }) => (

                        <article
                            key={title}
                            className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl"
                        >

                            <div className="mb-6 inline-flex rounded-xl bg-indigo-50 p-4 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">

                                <Icon size={28} />

                            </div>

                            <h3 className="mb-3 text-xl font-bold">
                                {title}
                            </h3>

                            <p className="leading-relaxed text-slate-500">
                                {description}
                            </p>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Features;