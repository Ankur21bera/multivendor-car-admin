
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { forgotAdminPassword } from "../../../Redux/Slices/AdminSlice";

const ForgotPassword = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            toast.error("Please enter your registered email");
            return;
        }

        try {
            setLoading(true);

            await dispatch(forgotAdminPassword(email)).unwrap();

            sessionStorage.setItem("adminResetEmail", email);
            toast.success("OTP sent to your email");

            navigate("/admin/verify-otp", {
                state: { email }
            });
        } catch (error) {
            toast.error(
                typeof error === "string"
                    ? error
                    : error?.message || "Unable to send OTP"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
            <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Mail size={27} />
                </div>

                <h1 className="text-2xl font-bold text-slate-900">
                    Forgot Password?
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                    Enter your registered admin email address.
                    We will send you an OTP to verify your identity.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Registered Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                        />
                    </div>

                    <button
                        disabled={loading}
                        className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading ? "Sending OTP..." : "Send Verification OTP"}
                    </button>
                </form>

                <Link
                    to="/admin/login"
                    className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
                >
                    <ArrowLeft size={17} />
                    Back to Login
                </Link>
            </div>
        </div>
    );
};

export default ForgotPassword;
