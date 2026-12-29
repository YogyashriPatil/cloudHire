import {
    CheckCircle2,
    Circle,
    TrendingUp
} from "lucide-react";

const ProfileCompletion = ({ profile, resumePath }) => {

    const requirements = [

        {
            label: "Phone number",
            completed: Boolean(profile.phone?.trim())
        },

        {
            label: "Location",
            completed: Boolean(profile.location?.trim())
        },

        {
            label: "Education",
            completed: Boolean(profile.education?.trim())
        },

        {
            label: "Technical skills",
            completed: Boolean(profile.skills?.trim())
        },

        {
            label: "Work experience",
            completed: Boolean(profile.experience?.trim())
        },

        {
            label: "Resume uploaded",
            completed: Boolean(resumePath)
        }

    ];

    const completedCount = requirements.filter(
        (item) => item.completed
    ).length;

    const percentage = Math.round(
        (completedCount / requirements.length) * 100
    );

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">

                <TrendingUp
                    size={25}
                    className="text-indigo-600"
                />

                <h2 className="text-lg font-bold">
                    Profile Completion
                </h2>

            </div>

            <div className="mt-6 flex items-center justify-between">

                <span className="text-sm text-slate-500">
                    Your progress
                </span>

                <span className="text-2xl font-bold text-indigo-600">
                    {percentage}%
                </span>

            </div>

            <div
                role="progressbar"
                aria-label="Profile completion"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"
            >

                <div
                    style={{ width: `${percentage}%` }}
                    className="h-full rounded-full bg-linear-to-r from-indigo-600 to-violet-500 transition-all duration-500"
                />

            </div>

            <div className="mt-6 space-y-4">

                {requirements.map((item) => (

                    <div
                        key={item.label}
                        className="flex items-center gap-3 text-sm"
                    >

                        {item.completed ? (

                            <CheckCircle2
                                size={19}
                                className="text-green-500"
                            />

                        ) : (

                            <Circle
                                size={19}
                                className="text-slate-300"
                            />

                        )}

                        <span className={
                            item.completed
                                ? "text-slate-700"
                                : "text-slate-500"
                        }>

                            {item.label}

                        </span>

                    </div>

                ))}

            </div>

            {percentage === 100 && (

                <div className="mt-6 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">

                    🎉 Your profile is complete!

                </div>

            )}

        </section>
    );
};

export default ProfileCompletion;