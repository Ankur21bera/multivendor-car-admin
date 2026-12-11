
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAdminDashboard,
} from "../../Redux/Slices/AdminSlice";

import {
  Users,
  Store,
  CarFront,
  CalendarCheck,
  IndianRupee,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock3,
  XCircle,
  CreditCard,
  Wallet,
  TrendingUp,
  Ban,
  AlertCircle,
} from "lucide-react";

// Currency formatter
const formatCurrency = (amount = 0) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// Date formatter
const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Status badge
const StatusBadge = ({ status }) => {
  const styles = {
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
    completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    cancelled: "bg-red-50 text-red-700 ring-red-200",
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    failed: "bg-red-50 text-red-700 ring-red-200",
    refunded: "bg-purple-50 text-purple-700 ring-purple-200",
  };

  const normalizedStatus = String(status || "unknown").toLowerCase();

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
        styles[normalizedStatus] ||
        "bg-gray-50 text-gray-600 ring-gray-200"
      }`}
    >
      {normalizedStatus}
    </span>
  );
};

// Main stat card
const StatCard = ({
  title,
  value,
  icon: Icon,
  color,
  description,
  amount = false,
}) => {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {amount ? formatCurrency(value) : value ?? 0}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
        >
          <Icon size={23} />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
        <span className="flex items-center gap-1 font-semibold text-emerald-600">
          <TrendingUp size={14} />
          Live Data
        </span>
        <span>{description}</span>
      </div>
    </div>
  );
};

// Progress row
const ProgressRow = ({ label, value, total, color }) => {
  const percentage =
    total > 0 ? Math.min((value / total) * 100, 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-600">{label}</span>

        <span className="text-sm font-semibold text-gray-900">
          {value ?? 0}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

// Overview card
const OverviewCard = ({ title, icon: Icon, children }) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Icon size={20} />
        </div>

        <h3 className="text-base font-bold text-gray-900">
          {title}
        </h3>
      </div>

      <div className="space-y-5">{children}</div>
    </div>
  );
};

const Dashboard = () => {
  const dispatch = useDispatch();

  const dashboardResponse = useSelector(
    (state) => state.admin.data["admin/getAdminDashboard"]
  );

  const loading = useSelector(
    (state) =>
      state.admin.loading["admin/getAdminDashboard"]
  );

  const error = useSelector(
    (state) =>
      state.admin.errors["admin/getAdminDashboard"]
  );

  const dashboard = dashboardResponse?.dashboard;

  useEffect(() => {
    dispatch(getAdminDashboard());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(getAdminDashboard());
  };

  if (loading && !dashboard) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

        <p className="mt-4 text-sm font-medium text-gray-600">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  if (error && !dashboard) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertCircle size={32} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Unable to Load Dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          {typeof error === "string"
            ? error
            : "Something went wrong while fetching dashboard data."}
        </p>

        <button
          onClick={handleRefresh}
          className="mt-6 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <RefreshCw size={17} />
          Try Again
        </button>
      </div>
    );
  }

  if (!dashboard) return null;

  const {
    users = {},
    vendors = {},
    cars = {},
    bookings = {},
    payments = {},
    revenue = {},
    recentBookings = [],
  } = dashboard;

  return (
    <div className="min-h-screen space-y-7 bg-gray-50/70 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Overview
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Welcome back! Here's what's happening with your car rental business.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Error while refreshing */}
      {error && dashboard && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Could not refresh dashboard. Showing previously loaded data.
        </div>
      )}

      {/* Main Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Users"
          value={users.total}
          icon={Users}
          color="bg-blue-50 text-blue-600"
          description={`${users.active ?? 0} active users`}
        />

        <StatCard
          title="Total Vendors"
          value={vendors.total}
          icon={Store}
          color="bg-purple-50 text-purple-600"
          description={`${vendors.pending ?? 0} pending approval`}
        />

        <StatCard
          title="Total Cars"
          value={cars.total}
          icon={CarFront}
          color="bg-amber-50 text-amber-600"
          description={`${cars.available ?? 0} available cars`}
        />

        <StatCard
          title="Total Bookings"
          value={bookings.total}
          icon={CalendarCheck}
          color="bg-emerald-50 text-emerald-600"
          description={`${bookings.confirmed ?? 0} confirmed bookings`}
        />
      </div>

      {/* Revenue */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-100">
              <Wallet size={18} />
              Total Revenue
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {formatCurrency(revenue.total)}
            </h2>

            <p className="mt-2 text-sm text-indigo-100">
              Total revenue from paid bookings
            </p>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <IndianRupee size={34} />
          </div>
        </div>
      </div>

      {/* Users and Vendors */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        <OverviewCard title="Users Overview" icon={Users}>
          <ProgressRow
            label="Active Users"
            value={users.active}
            total={users.total}
            color="bg-emerald-500"
          />

          <ProgressRow
            label="Blocked Users"
            value={users.blocked}
            total={users.total}
            color="bg-red-500"
          />

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <span className="text-sm font-medium text-gray-500">
              Total Registered Users
            </span>

            <span className="text-lg font-bold text-gray-900">
              {users.total ?? 0}
            </span>
          </div>
        </OverviewCard>

        <OverviewCard title="Vendors Overview" icon={Store}>
          <ProgressRow
            label="Approved Vendors"
            value={vendors.approved}
            total={vendors.total}
            color="bg-emerald-500"
          />

          <ProgressRow
            label="Pending Vendors"
            value={vendors.pending}
            total={vendors.total}
            color="bg-amber-500"
          />

          <ProgressRow
            label="Rejected Vendors"
            value={vendors.rejected}
            total={vendors.total}
            color="bg-red-500"
          />

          <ProgressRow
            label="Blocked Vendors"
            value={vendors.blocked}
            total={vendors.total}
            color="bg-gray-500"
          />
        </OverviewCard>
      </div>

      {/* Cars and Bookings */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        <OverviewCard title="Cars Overview" icon={CarFront}>
          <ProgressRow
            label="Available Cars"
            value={cars.available}
            total={cars.total}
            color="bg-emerald-500"
          />

          <ProgressRow
            label="Unavailable Cars"
            value={cars.unavailable}
            total={cars.total}
            color="bg-amber-500"
          />

          <ProgressRow
            label="Blocked Cars"
            value={cars.blocked}
            total={cars.total}
            color="bg-red-500"
          />

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <span className="text-sm font-medium text-gray-500">
              Total Cars
            </span>

            <span className="text-lg font-bold text-gray-900">
              {cars.total ?? 0}
            </span>
          </div>
        </OverviewCard>

        <OverviewCard title="Bookings Overview" icon={CalendarCheck}>
          <ProgressRow
            label="Pending Bookings"
            value={bookings.pending}
            total={bookings.total}
            color="bg-amber-500"
          />

          <ProgressRow
            label="Confirmed Bookings"
            value={bookings.confirmed}
            total={bookings.total}
            color="bg-blue-500"
          />

          <ProgressRow
            label="Completed Bookings"
            value={bookings.completed}
            total={bookings.total}
            color="bg-emerald-500"
          />

          <ProgressRow
            label="Cancelled Bookings"
            value={bookings.cancelled}
            total={bookings.total}
            color="bg-red-500"
          />
        </OverviewCard>
      </div>

      {/* Payment Overview */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <CreditCard size={20} />
          </div>

          <div>
            <h3 className="font-bold text-gray-900">
              Payment Overview
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Payment status across all bookings
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className="rounded-xl bg-emerald-50 p-4">
            <CheckCircle2 className="text-emerald-600" size={23} />

            <h3 className="mt-3 text-2xl font-bold text-emerald-700">
              {payments.paid ?? 0}
            </h3>

            <p className="mt-1 text-sm font-medium text-emerald-700">
              Paid
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 p-4">
            <Clock3 className="text-amber-600" size={23} />

            <h3 className="mt-3 text-2xl font-bold text-amber-700">
              {payments.pending ?? 0}
            </h3>

            <p className="mt-1 text-sm font-medium text-amber-700">
              Pending
            </p>
          </div>

          <div className="rounded-xl bg-red-50 p-4">
            <XCircle className="text-red-600" size={23} />

            <h3 className="mt-3 text-2xl font-bold text-red-700">
              {payments.failed ?? 0}
            </h3>

            <p className="mt-1 text-sm font-medium text-red-700">
              Failed
            </p>
          </div>

          <div className="rounded-xl bg-purple-50 p-4">
            <ArrowDownRight className="text-purple-600" size={23} />

            <h3 className="mt-3 text-2xl font-bold text-purple-700">
              {payments.refunded ?? 0}
            </h3>

            <p className="mt-1 text-sm font-medium text-purple-700">
              Refunded
            </p>
          </div>

        </div>
      </div>

      {/* Recent Bookings */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Recent Bookings
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Latest 5 bookings from your platform
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
            <CalendarCheck size={17} />
            Latest Activity
          </div>
        </div>

        {recentBookings.length === 0 ? (
          <div className="p-10 text-center">
            <CalendarCheck
              size={38}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 font-semibold text-gray-700">
              No bookings found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Recent bookings will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Car
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Customer
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Vendor
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Booking Date
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Amount
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Status
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Payment
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentBookings.map((booking) => (
                  <tr
                    key={booking._id}
                    className="transition hover:bg-gray-50/80"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {booking.car?.image ? (
                          <img
                            src={booking.car.image}
                            alt="Car"
                            className="h-12 w-16 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                            <CarFront size={22} />
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-900">
                            {booking.car?.brand || "Unknown"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {booking.car?.model || "Car"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {booking.user?.name || "N/A"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {booking.user?.email || ""}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-800">
                        {booking.owner?.name || "N/A"}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-700">
                        {formatDate(booking.pickupDate)}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        to {formatDate(booking.returnDate)}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">
                        {formatCurrency(booking.totalPrice)}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {booking.totalDays || 0} days
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={booking.status} />
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={booking.paymentStatus} />

                      <p className="mt-1 text-xs text-gray-500">
                        {booking.paymentMethod || "N/A"}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-col justify-between gap-2 border-t border-gray-200 pt-5 text-xs text-gray-500 sm:flex-row">
        <p>Admin Dashboard</p>

        <p>
          Showing live data from your car rental platform.
        </p>
      </div>

    </div>
  );
};

export default Dashboard;
