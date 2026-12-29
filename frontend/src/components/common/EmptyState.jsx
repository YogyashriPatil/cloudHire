import { Link } from "react-router-dom";
import { Inbox } from "lucide-react";

const EmptyState = ({
    icon: Icon = Inbox,
    title = "No data found",
    description,
    actionText,
    actionLink
}) => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-indigo-50">

                <Icon size={42} className="text-indigo-400" />

            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-900">
                {title}
            </h2>

            {description && (
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                    {description}
                </p>
            )}

            {actionText && actionLink && (
                <Link
                    to={actionLink}
                    className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                >
                    {actionText}
                </Link>
            )}

        </div>
    );
};

export default EmptyState;