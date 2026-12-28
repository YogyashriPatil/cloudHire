import { LoaderCircle } from "lucide-react";

const Loader = ({ message = "Loading..." }) => {

    return (
        <div className="flex min-h-64 flex-col items-center justify-center gap-4">

            <LoaderCircle
                size={40}
                className="animate-spin text-indigo-600"
            />

            <p className="text-sm text-slate-500">
                {message}
            </p>

        </div>
    );
};

export default Loader;