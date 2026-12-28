import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cloud, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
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
        setLoading(true);

        try {
            const user = await login(formData);

            toast.success("Login successful!");

            if (user.role === "recruiter") {
                navigate("/recruiter/dashboard", { replace: true });
            } else if (user.role === "job_seeker") {
                navigate("/seeker/dashboard", { replace: true });
            } else {
                navigate("/unauthorized");
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12">

            <div className="w-full max-w-md animate-fade-up">

                <Link
                    to="/"
                    className="mb-8 flex items-center justify-center gap-3 text-3xl font-bold text-white"
                >
                    <Cloud size={35} className="text-indigo-400" />
                    CloudHire
                </Link>

                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

                    <h1 className="text-3xl font-bold">
                        Welcome back
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Sign in to continue to CloudHire.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6"
                    >

                        <div>
                            <label htmlFor="email" className="mb-2 block font-medium">
                                Email Address
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500">

                                <Mail size={20} className="text-slate-400" />

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                    className="w-full py-3.5 outline-none"
                                />

                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-2 block font-medium">
                                Password
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500">

                                <Lock size={20} className="text-slate-400" />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    required
                                    className="w-full py-3.5 outline-none"
                                />

                                <button
                                    type="button"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-slate-400"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>

                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                            {!loading && <ArrowRight size={20} />}
                        </button>

                    </form>

                    <p className="mt-7 text-center text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-semibold text-indigo-600 hover:underline"
                        >
                            Create account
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

export default Login;