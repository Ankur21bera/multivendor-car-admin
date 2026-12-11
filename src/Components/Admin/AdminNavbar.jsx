
import {
    Bell,
    Menu,
    Search,
    LogOut,
    ShieldCheck
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { logoutAdmin } from "../../Redux/Slices/AdminSlice";

const AdminNavbar = ({ setMobileOpen }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const admin = useSelector((state) => state.admin.admin);

    const handleLogout = () => {
        dispatch(logoutAdmin());

        toast.success("Logged out successfully");
        navigate("/admin/login", { replace: true });
    };

    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6 lg:px-8">
            {/* Left */}
            <div className="flex min-w-0 items-center gap-3">
                <button
                    onClick={() => setMobileOpen(true)}
                    className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={23} />
                </button>

                <div className="min-w-0">
                    <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                        Admin Dashboard
                    </h1>
                    <p className="hidden text-xs text-slate-500 sm:block">
                        Manage your car rental platform
                    </p>
                </div>
            </div>

            {/* Right */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
                    <Search size={17} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-32 bg-transparent text-sm outline-none placeholder:text-slate-400 lg:w-44"
                    />
                </div>

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                >
                    <Bell size={21} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                </button>

                <div className="hidden h-9 w-px bg-slate-200 sm:block" />

                <div className="hidden items-center gap-2 sm:flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                        <ShieldCheck size={21} />
                    </div>

                    <div className="max-w-32">
                        <p className="truncate text-sm font-bold text-slate-800">
                            {admin?.name || "Administrator"}
                        </p>
                        <p className="text-xs text-slate-500">
                            Super Admin
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                    title="Logout"
                >
                    <LogOut size={17} />
                    <span className="hidden md:inline">Logout</span>
                </button>
            </div>
        </header>
    );
};

export default AdminNavbar;