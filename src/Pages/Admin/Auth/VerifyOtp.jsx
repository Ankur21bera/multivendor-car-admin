
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, MailCheck } from "lucide-react";
import toast from "react-hot-toast";
import {
    verifyAdminOtp,
    resendAdminOtp
} from "../../../Redux/Slices/AdminSlice";

const VerifyOtp = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const email =
        location.state?.email ||
        sessionStorage.getItem("adminResetEmail") ||
        "";

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    const handleVerify = async (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Please restart the forgot password process");
            navigate("/admin/forgot-password");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            toast.error("Please enter a valid 6-digit OTP");
            return;
        }

        try {
            setLoading(true);

            await dispatch(verifyAdminOtp({ email, otp })).unwrap();

            toast.success("OTP verified successfully");

            navigate("/admin/reset-password", {
                state: { email }
            });
        } catch (error) {
            toast.error(
                typeof error === "string"
                    ? error
                    : error?.message || "OTP verification failed"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        if (!email) {
            toast.error("Email address not found");
            return;
        }

        try {
            setResending(true);

            await dispatch(resendAdminOtp(email)).unwrap();

            toast.success("New OTP sent successfully");
        } catch (error) {
            toast.error(
                typeof error === "string"
                    ? error
                    : error?.message || "Unable to resend OTP"
            );
        } finally {
            setResending(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
            <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <MailCheck size={28} />
                </div>

                <h1 className="text-2xl font-bold text-slate-900">
                    Verify OTP
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                    Enter the 6-digit OTP sent to your registered email.
                </p>

                <p className="mt-3 break-all text-sm font-semibold text-blue-600">
                    {email || "Email not available"}
                </p>

                <form onSubmit={handleVerify} className="mt-8 space-y-5">
                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="Enter 6-digit OTP"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-2xl font-bold tracking-[12px] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />

                    <button
                        disabled={loading || !email}
                        className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <span className="text-sm text-slate-500">
                        Didn't receive the OTP?
                    </span>

                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={resending || !email}
                        className="ml-2 text-sm font-bold text-blue-600 hover:text-blue-700 disabled:opacity-50"
                    >
                        {resending ? "Sending..." : "Resend OTP"}
                    </button>
                </div>

                <Link
                    to="/admin/forgot-password"
                    className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
                >
                    <ArrowLeft size={17} />
                    Change Email
                </Link>
            </div>
        </div>
    );
};

export default VerifyOtp;