
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Store,
    Users,
    CarFront,
    CalendarDays,
    Star,
    ShieldCheck,
    ChevronLeft,
    ChevronRight,
    X
} from "lucide-react";

const menuItems = [
    { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Vendors", path: "/admin/vendors", icon: Store },
    { title: "Users", path: "/admin/users", icon: Users },
    { title: "Cars", path: "/admin/cars", icon: CarFront },
    { title: "Bookings", path: "/admin/bookings", icon: CalendarDays },
    { title: "Reviews", path: "/admin/reviews", icon: Star }
];

const AdminSidebar = ({ mobileOpen, setMobileOpen }) => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            {mobileOpen && (
                <div
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#101827] text-white shadow-2xl transition-all duration-300
                ${collapsed ? "w-20" : "w-72"}
                ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0`}
            >
                {/* Brand */}
                <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30">
                            <CarFront size={25} />
                        </div>

                        {!collapsed && (
                            <div>
                                <h2 className="text-xl font-extrabold tracking-tight">
                                    Drive<span className="text-blue-400">Admin</span>
                                </h2>
                                <p className="text-[11px] tracking-wide text-slate-400">
                                    CONTROL CENTER
                                </p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-4 py-7">
                    {!collapsed && (
                        <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[2px] text-slate-500">
                            Workspace
                        </p>
                    )}

                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileOpen(false)}
                                    title={collapsed ? item.title : ""}
                                    className={({ isActive }) =>
                                        `group flex items-center gap-3 rounded-xl px-3.5 py-3.5 text-sm font-medium transition-all ${
                                            collapsed ? "justify-center" : ""
                                        } ${
                                            isActive
                                                ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40"
                                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`
                                    }
                                >
                                    <Icon
                                        size={20}
                                        className="shrink-0"
                                    />

                                    {!collapsed && (
                                        <span>{item.title}</span>
                                    )}
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>

                {/* Admin Card */}
                <div className="shrink-0 border-t border-white/10 p-4">
                    <div className={`flex items-center gap-3 rounded-xl bg-white/5 p-3 ${collapsed ? "justify-center" : ""}`}>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                            <ShieldCheck size={21} />
                        </div>

                        {!collapsed && (
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-white">
                                    Admin Portal
                                </p>
                                <p className="text-xs text-slate-400">
                                    Secure Dashboard
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Desktop Collapse */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-24 hidden h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-blue-600 text-white shadow-lg hover:bg-blue-700 lg:flex"
                    title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                >
                    {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
            </aside>
        </>
    );
};

export default AdminSidebar;