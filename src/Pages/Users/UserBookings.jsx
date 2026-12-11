
import React, { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, CarFront, CalendarDays, UserRound,
  CreditCard, RefreshCw, MapPin, ClipboardList
} from "lucide-react";
import toast from "react-hot-toast";
import { getUserBookingHistory } from "../../Redux/Slices/AdminSlice";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const formatPrice = (price) => {
  if (price === undefined || price === null) return "—";
  return `₹${Number(price).toLocaleString("en-IN")}`;
};

const getStatusStyle = (status) => {
  const value = String(status || "").toLowerCase();

  if (["confirmed", "completed", "paid", "success"].includes(value)) {
    return "bg-emerald-50 text-emerald-700";
  }
  if (["pending", "processing"].includes(value)) {
    return "bg-amber-50 text-amber-700";
  }
  if (["cancelled", "canceled", "failed", "rejected"].includes(value)) {
    return "bg-red-50 text-red-700";
  }
  return "bg-slate-100 text-slate-600";
};

const StatusBadge = ({ status }) => (
  <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(status)}`}>
    {status || "Not available"}
  </span>
);

const UserBookings = () => {
  const { userId } = useParams();
  const dispatch = useDispatch();

  const bookingData = useSelector(
    (state) => state.admin.data?.["admin/getUserBookingHistory"]
  );
  const loading = useSelector(
    (state) => state.admin.loading?.["admin/getUserBookingHistory"]
  );

  const user = bookingData?.user;
  const bookings = bookingData?.bookings || [];
  const totalBookings = bookingData?.totalBookings ?? bookings.length;

  const fetchBookings = useCallback(async () => {
    if (!userId) return;

    try {
      await dispatch(getUserBookingHistory({ userId })).unwrap();
    } catch (error) {
      toast.error(error || "Booking history load nahi ho payi");
    }
  }, [dispatch, userId]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  if (loading && !bookingData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <RefreshCw size={30} className="mx-auto animate-spin text-blue-600" />
          <p className="mt-3 text-sm text-slate-500">Loading booking history...</p>
        </div>
      </div>
    );
  }

  if (!bookingData) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <ClipboardList size={42} className="text-slate-300" />
        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Booking history unavailable
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Booking data load nahi ho paya.
        </p>
        <button
          onClick={fetchBookings}
          className="mt-5 cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to={`/admin/users/${userId}`}
            className="mb-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to User Details
          </Link>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Booking History
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            All bookings made by this user.
          </p>
        </div>

        <button
          onClick={fetchBookings}
          disabled={loading}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* User Info */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <UserRound size={23} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              {user?.name || "User"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {user?.email || "—"}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 px-5 py-3">
          <p className="text-xs text-slate-500">Total Bookings</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {totalBookings}
          </p>
        </div>
      </div>

      {/* Booking List */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="font-bold text-slate-900">All Bookings</h2>
          <p className="mt-1 text-xs text-slate-500">
            {totalBookings} booking record(s) found
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
              <CarFront size={32} />
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">
              No bookings found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              This user has not made any bookings yet.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {bookings.map((booking, index) => {
              const car = booking.car || {};
              const owner = booking.owner || {};
              const bookingId = booking._id;

              const carName = [
                car.brand,
                car.model
              ].filter(Boolean).join(" ") || car.name || "Car details unavailable";

              const startDate = booking.startDate || booking.pickupDate;
              const endDate = booking.endDate || booking.returnDate;

              return (
                <div
                  key={bookingId || index}
                  className="p-5 transition hover:bg-slate-50/60"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    {/* Car */}
                    <div className="flex min-w-0 gap-4">
                      <img
                        src={
                          car.image ||
                          car.images?.[0] ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(carName)}`
                        }
                        alt={carName}
                        className="h-20 w-24 shrink-0 rounded-xl border border-slate-200 bg-slate-100 object-cover"
                      />

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-400">
                          Booking #{index + 1}
                        </p>
                        <h3 className="mt-1 truncate font-bold text-slate-900">
                          {carName}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          ID: {bookingId || "—"}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <StatusBadge status={booking.status} />
                          <StatusBadge status={booking.paymentStatus} />
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="lg:text-right">
                      <p className="text-xs text-slate-500">Total Amount</p>
                      <p className="mt-1 text-xl font-bold text-slate-900">
                        {formatPrice(booking.totalPrice)}
                      </p>
                      <p className="mt-1 text-xs capitalize text-slate-500">
                        {booking.paymentMethod || "Payment method unavailable"}
                      </p>
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        Pickup Date
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {formatDate(startDate)}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        Return Date
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {formatDate(endDate)}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="flex items-center gap-2 text-xs text-slate-500">
                        <MapPin size={14} />
                        Car Location
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {car.location?.city || car.city || "—"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="flex items-center gap-2 text-xs text-slate-500">
                        <UserRound size={14} />
                        Vendor
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                        {owner.name || owner.businessName || "—"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400">
                      Booked on: {formatDate(booking.createdAt)}
                    </p>

                    {bookingId && (
                      <Link
                        to={`/admin/bookings/${bookingId}`}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                      >
                        <ClipboardList size={15} />
                        View Booking
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserBookings;
