const statusStyles = {

    pending: "bg-amber-100 text-amber-700",

    shortlisted: "bg-blue-100 text-blue-700",

    selected: "bg-green-100 text-green-700",

    rejected: "bg-red-100 text-red-700",

    active: "bg-green-100 text-green-700",

    closed: "bg-slate-200 text-slate-700"

};

const StatusBadge = ({ status }) => {

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                statusStyles[status] ||
                "bg-slate-100 text-slate-600"
            }`}
        >

            {status || "Unknown"}

        </span>
    );
};

export default StatusBadge;