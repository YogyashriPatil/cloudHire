const colors = {
    indigo: "bg-indigo-100 text-indigo-600",
    amber: "bg-amber-100 text-amber-600",
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    red: "bg-red-100 text-red-600"
};

const StatCard = ({
    title,
    value,
    icon: Icon,
    color = "indigo"
}) => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-slate-900">
                        {value}
                    </h2>

                </div>

                <div className={`rounded-2xl p-4 ${colors[color] || colors.indigo}`}>

                    <Icon size={25} />

                </div>

            </div>

        </div>
    );
};

export default StatCard;