
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { CarFront, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { adminLogin } from "../../../Redux/Slices/AdminSlice";

const AdminLogin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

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

        if (!formData.email.trim() || !formData.password) {
            toast.error("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            await dispatch(adminLogin(formData)).unwrap();

            toast.success("Login successful!");
            navigate("/admin/dashboard", { replace: true });
        } catch (error) {
            toast.error(
                typeof error === "string"
                    ? error
                    : error?.message || "Invalid email or password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-950">
            {/* Left Panel */}
            <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-slate-950 p-12 text-white lg:flex">
                <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

                <div className="relative z-10 flex items-center gap-3">
                    <div className="rounded-xl bg-white/15 p-3">
                        <CarFront size={30} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">
                            DriveAdmin
                        </h1>
                        <p className="text-sm text-blue-200">
                            Management Portal
                        </p>
                    </div>
                </div>

                <div className="relative z-10 max-w-lg">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-blue-200">
                        Administration
                    </p>

                    <h2 className="text-5xl font-bold leading-tight">
                        Manage your
                        <span className="text-blue-300"> car rental </span>
                        business smarter.
                    </h2>

                    <p className="mt-6 leading-7 text-blue-100">
                        Manage vendors, customers, cars, bookings and
                        reviews from one secure dashboard.
                    </p>
                </div>

                <p className="relative z-10 text-sm text-blue-200">
                    © {new Date().getFullYear()} DriveAdmin. All rights reserved.
                </p>
            </div>

            {/* Login Form */}
            <div className="flex w-full items-center justify-center bg-slate-50 px-5 py-10 lg:w-1/2">
                <div className="w-full max-w-md">
                    <div className="mb-8 text-center lg:hidden">
                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                            <CarFront size={30} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            DriveAdmin
                        </h1>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-10">
                        <div className="mb-8">
                            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                                Admin Access
                            </span>

                            <h2 className="mt-5 text-3xl font-bold text-slate-900">
                                Welcome back
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Sign in to access your admin dashboard.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>

                                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                                    <Mail size={19} className="text-slate-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="admin@example.com"
                                        autoComplete="username"
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Password
                                    </label>
                                    <Link
                                        to="/admin/forgot-password"
                                        className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                                    <LockKeyhole size={19} className="text-slate-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-slate-400 hover:text-slate-700"
                                    >
                                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Signing in..." : "Sign In to Dashboard"}
                            </button>
                        </form>

                        <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">
                            <LockKeyhole size={14} />
                            Secure Admin Authentication
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
