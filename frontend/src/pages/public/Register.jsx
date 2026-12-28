import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
    Cloud,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    BriefcaseBusiness,
    Building2,
    ArrowRight
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const Register = () => {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: searchParams.get("role") === "recruiter"
            ? "recruiter"
            : "job_seeker"
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            return toast.error("Please enter your name");
        }

        if (formData.password.length < 8) {
            return toast.error("Password must contain at least 8 characters");
        }

        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        setLoading(true);

        try {

            await register({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
                role: formData.role
            });

            toast.success("Account created successfully!");

            navigate("/login", { replace: true });

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Registration failed"
            );

        } finally {
            setLoading(false);
        }
    };

    const fields = [
        {
            name: "name",
            label: "Full Name",
            type: "text",
            placeholder: "Enter your full name",
            icon: User
        },
        {
            name: "email",
            label: "Email Address",
            type: "email",
            placeholder: "Enter your email",
            icon: Mail
        },
        {
            name: "password",
            label: "Password",
            type: showPassword ? "text" : "password",
            placeholder: "Minimum 8 characters",
            icon: Lock
        },
        {
            name: "confirmPassword",
            label: "Confirm Password",
            type: showPassword ? "text" : "password",
            placeholder: "Confirm your password",
            icon: Lock
        }
    ];

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12">

            <div className="w-full max-w-lg animate-fade-up">

                <Link
                    to="/"
                    className="mb-8 flex items-center justify-center gap-3 text-3xl font-bold text-white"
                >
                    <Cloud size={35} className="text-indigo-400" />
                    CloudHire
                </Link>

                <div className="rounded-3xl bg-white p-8 shadow-2xl">

                    <h1 className="text-3xl font-bold">
                        Create your account
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Start your journey with CloudHire.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-7 space-y-5"
                    >

                        {/* Role selection */}

                        <div>

                            <p className="mb-3 font-medium">
                                I want to join as
                            </p>

                            <div className="grid grid-cols-2 gap-4">

                                {[
                                    {
                                        role: "job_seeker",
                                        title: "Job Seeker",
                                        icon: BriefcaseBusiness
                                    },
                                    {
                                        role: "recruiter",
                                        title: "Recruiter",
                                        icon: Building2
                                    }
                                ].map(({ role, title, icon: Icon }) => (

                                    <button
                                        key={role}
                                        type="button"
                                        aria-pressed={formData.role === role}
                                        onClick={() =>
                                            setFormData({
                                                ...formData,
                                                role
                                            })
                                        }
                                        className={`flex flex-col items-center gap-3 rounded-xl border-2 p-5 transition ${
                                            formData.role === role
                                                ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                                                : "border-slate-200 text-slate-500 hover:border-indigo-300"
                                        }`}
                                    >

                                        <Icon size={28} />

                                        <span className="font-semibold">
                                            {title}
                                        </span>

                                    </button>

                                ))}

                            </div>

                        </div>

                        {/* Form fields */}

                        {fields.map(({
                            name,
                            label,
                            type,
                            placeholder,
                            icon: Icon
                        }) => (

                            <div key={name}>

                                <label htmlFor={name} className="mb-2 block font-medium">
                                    {label}
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500">

                                    <Icon size={20} className="text-slate-400" />

                                    <input
                                        id={name}
                                        name={name}
                                        type={type}
                                        placeholder={placeholder}
                                        value={formData[name]}
                                        onChange={handleChange}
                                        required
                                        className="w-full py-3.5 outline-none"
                                    />

                                    {name === "password" && (
                                        <button
                                            type="button"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            className="text-slate-400"
                                        >
                                            {showPassword
                                                ? <EyeOff size={20} />
                                                : <Eye size={20} />
                                            }
                                        </button>
                                    )}

                                </div>

                            </div>

                        ))}

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >

                            {loading
                                ? "Creating account..."
                                : "Create Account"
                            }

                            {!loading && <ArrowRight size={20} />}

                        </button>

                    </form>

                    <p className="mt-6 text-center text-sm text-slate-500">

                        Already have an account?{" "}

                        <Link
                            to="/login"
                            className="font-semibold text-indigo-600 hover:underline"
                        >
                            Sign In
                        </Link>

                    </p>

                </div>

                <Link
                    to="/"
                    className="mt-6 block text-center text-sm text-slate-400 hover:text-white"
                >
                    ← Back to Home
                </Link>

            </div>

        </div>
    );
};

export default Register;