
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, UserRound, Mail, Phone, MapPin, CalendarDays,
  ShieldCheck, ShieldAlert, Ban, CheckCircle2, RefreshCw,
  CarFront, LockKeyhole, X
} from "lucide-react";
import toast from "react-hot-toast";
import {
  getUserDetails,
  blockUser,
  unblockUser
} from "../../Redux/Slices/AdminSlice";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit", month: "long", year: "numeric"
  });
};

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
    <div className="rounded-lg bg-white p-2 text-slate-500 shadow-sm">
      <Icon size={18} />
    </div>
    <div className="min-w-0">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-slate-800">
        {value || "—"}
      </p>
    </div>
  </div>
);

const UserDetails = () => {
  const { userId } = useParams();
  const dispatch = useDispatch();

  const detailsData = useSelector(
    (state) => state.admin.data?.["admin/getUserDetails"]
  );
  const loading = useSelector(
    (state) => state.admin.loading?.["admin/getUserDetails"]
  );

  const user = detailsData?.user;
  const totalBookings = detailsData?.totalBookings ?? 0;

  const [showBlockModal, setShowBlockModal] = useState(false);
  const [reason, setReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUser = useCallback(async () => {
    if (!userId) return;
    try {
      await dispatch(getUserDetails({ userId })).unwrap();
    } catch (error) {
      toast.error(error || "User details load nahi ho payi");
    }
  }, [dispatch, userId]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleBlock = async (e) => {
    e.preventDefault();

    if (reason.trim().length > 500) {
      toast.error("Reason 500 characters se zyada nahi ho sakta");
      return;
    }

    setActionLoading(true);
    try {
      await dispatch(
        blockUser({ userId, reason: reason.trim() })
      ).unwrap();

      toast.success("User blocked successfully");
      setShowBlockModal(false);
      setReason("");
      await fetchUser();
    } catch (error) {
      toast.error(error || "User block nahi ho paya");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnblock = async () => {
    const confirmed = window.confirm(
      "Kya aap is user ko unblock karna chahte hain?"
    );
    if (!confirmed) return;

    setActionLoading(true);
    try {
      await dispatch(unblockUser({ userId })).unwrap();
      toast.success("User unblocked successfully");
      await fetchUser();
    } catch (error) {
      toast.error(error || "User unblock nahi ho paya");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading && !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-blue-600" size={30} />
          <p className="mt-3 text-sm text-slate-500">Loading user details...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <UserRound size={42} className="text-slate-300" />
        <h2 className="mt-4 text-xl font-bold text-slate-800">User not found</h2>
        <p className="mt-1 text-sm text-slate-500">
          User details load nahi ho payi.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={fetchUser}
            className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
          <Link
            to="/admin/users"
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/admin/users"
            className="mb-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Users
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            User Details
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage user account information.
          </p>
        </div>

        <button
          onClick={fetchUser}
          disabled={loading}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
              <img
                src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "User")}`}
                alt={user.name}
                className="h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-md"
              />
              <div className="pb-1">
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {user.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                <span className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  user.isBlocked
                    ? "bg-red-50 text-red-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}>
                  {user.isBlocked ? <Ban size={13} /> : <ShieldCheck size={13} />}
                  {user.isBlocked ? "Blocked Account" : "Active Account"}
                </span>
              </div>
            </div>

            {user.isBlocked ? (
              <button
                onClick={handleUnblock}
                disabled={actionLoading}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
              >
                <CheckCircle2 size={17} />
                {actionLoading ? "Please wait..." : "Unblock User"}
              </button>
            ) : (
              <button
                onClick={() => setShowBlockModal(true)}
                disabled={actionLoading}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                <Ban size={17} />
                Block User
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Bookings</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {totalBookings}
              </h3>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <CarFront size={23} />
            </div>
          </div>
          <Link
            to={`/admin/users/${userId}/bookings`}
            className="mt-4 inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View Booking History <ArrowLeft className="rotate-180" size={15} />
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Account Status</p>
              <h3 className={`mt-2 text-xl font-bold ${
                user.isBlocked ? "text-red-600" : "text-emerald-600"
              }`}>
                {user.isBlocked ? "Blocked" : "Active"}
              </h3>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={23} />
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Current account availability
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Joined On</p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                {formatDate(user.createdAt)}
              </h3>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <CalendarDays size={23} />
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500">Registration date</p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
            <UserRound size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Personal Information</h2>
            <p className="text-xs text-slate-500">User's basic details</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={UserRound} label="Full Name" value={user.name} />
          <InfoCard icon={Mail} label="Email Address" value={user.email} />
          <InfoCard icon={Phone} label="Mobile Number" value={user.mobile} />
          <InfoCard icon={UserRound} label="Gender" value={user.gender} />
          <InfoCard icon={ShieldCheck} label="Role" value={user.role} />
          <InfoCard icon={CalendarDays} label="Last Updated" value={formatDate(user.updatedAt)} />
        </div>
      </div>

      {/* Address */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
            <MapPin size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Address Information</h2>
            <p className="text-xs text-slate-500">Registered user address</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={MapPin} label="Street" value={user.address?.street} />
          <InfoCard icon={MapPin} label="City" value={user.address?.city} />
          <InfoCard icon={MapPin} label="District" value={user.address?.district} />
          <InfoCard icon={MapPin} label="State" value={user.address?.state} />
          <InfoCard icon={MapPin} label="Pincode" value={user.address?.pincode} />
        </div>
      </div>

      {/* Block Information */}
      {user.isBlocked && (
        <div className="rounded-2xl border border-red-100 bg-red-50/70 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-red-600" size={22} />
            <h2 className="font-bold text-red-800">Block Information</h2>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-red-600">Blocked On</p>
              <p className="mt-1 text-sm font-semibold text-red-900">
                {formatDate(user.blockedAt)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-red-600">Block Reason</p>
              <p className="mt-1 text-sm font-semibold text-red-900">
                {user.blockReason || "No reason provided"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Block Modal */}
      {showBlockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
                  <LockKeyhole size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Block User</h3>
                  <p className="text-xs text-slate-500">{user.name}</p>
                </div>
              </div>
              <button
                onClick={() => setShowBlockModal(false)}
                className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleBlock} className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Block Reason <span className="font-normal text-slate-400">(Optional)</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={500}
                rows={4}
                placeholder="Enter reason for blocking this user..."
                className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
              />
              <p className="mt-1 text-right text-xs text-slate-400">
                {reason.length}/500
              </p>

              <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowBlockModal(false)}
                  className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {actionLoading ? "Blocking..." : "Confirm Block"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetails;
