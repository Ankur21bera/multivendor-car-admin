
import React, { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  RefreshCw,
  CalendarDays,
  UserRound,
  CarFront,
  Store,
  CreditCard,
  IndianRupee,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ShieldCheck,
  Hash,
  FileText,
  CalendarCheck,
  Gauge,
  Fuel,
  Settings2,
  Palette,
  Wallet,
  ReceiptText,
} from "lucide-react";
import { getAdminBookingDetails } from "../../Redux/Slices/AdminSlice";

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
};

const StatusBadge = ({ status, type = "booking" }) => {
  const value = String(status || "unknown").toLowerCase();

  const bookingStyles = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    confirmed: "bg-blue-50 text-blue-700 border-blue-200",
    completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cancelled: "bg-red-50 text-red-700 border-red-200",
  };

  const paymentStyles = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    failed: "bg-red-50 text-red-700 border-red-200",
    refunded: "bg-purple-50 text-purple-700 border-purple-200",
  };

  const styles = type === "payment" ? paymentStyles : bookingStyles;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
        styles[value] || "bg-gray-100 text-gray-600 border-gray-200"
      }`}
    >
      {value}
    </span>
  );
};

const InfoItem = ({ label, value, icon: Icon }) => (
  <div className="flex min-w-0 items-start gap-3">
    {Icon && (
      <div className="rounded-lg bg-gray-50 p-2 text-gray-500">
        <Icon size={17} />
      </div>
    )}

    <div className="min-w-0">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-900">
        {value || "—"}
      </p>
    </div>
  </div>
);

const SectionCard = ({ title, subtitle, icon: Icon, children }) => (
  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
    <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
      <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
        <Icon size={20} />
      </div>

      <div>
        <h2 className="font-bold text-gray-900">{title}</h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p>
        )}
      </div>
    </div>

    <div className="p-5 sm:p-6">{children}</div>
  </div>
);

const BookingDetail = () => {
  const dispatch = useDispatch();
  const { bookingId } = useParams();

  const bookingData = useSelector(
    (state) => state.admin.data["admin/getAdminBookingDetails"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAdminBookingDetails"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getAdminBookingDetails"]
  );

  const fetchBooking = useCallback(async () => {
    if (!bookingId) return;

    try {
      await dispatch(
        getAdminBookingDetails({ bookingId })
      ).unwrap();
    } catch (err) {
      toast.error(
        typeof err === "string" ? err : "Unable to fetch booking details"
      );
    }
  }, [dispatch, bookingId]);

  useEffect(() => {
    fetchBooking();
  }, [fetchBooking]);

  const booking =
    bookingData?.booking ||
    bookingData?.data?.booking ||
    bookingData?.data ||
    bookingData;

  if (loading && !booking) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
        <p className="text-sm text-gray-500">
          Loading booking details...
        </p>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
        <AlertCircle size={42} className="text-red-500" />

        <h2 className="mt-4 text-lg font-bold text-gray-900">
          Unable to load booking
        </h2>

        <p className="mt-2 text-sm text-gray-500">{error}</p>

        <button
          onClick={fetchBooking}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>

        <Link
          to="/admin/bookings"
          className="mt-4 text-sm font-semibold text-gray-500 hover:text-blue-600"
        >
          Back to Bookings
        </Link>
      </div>
    );
  }

  if (!booking || !booking._id) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <CalendarDays size={42} className="text-gray-300" />

        <h2 className="mt-4 font-bold text-gray-900">
          Booking not found
        </h2>

        <Link
          to="/admin/bookings"
          className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
        >
          Back to Bookings
        </Link>
      </div>
    );
  }

  const user = booking.user || {};
  const car = booking.car || {};
  const owner = booking.owner || {};

  const carName = `${car.brand || ""} ${car.model || ""}`.trim();

  const transactionId =
    booking.transactionId ||
    booking.razorpay_payment_id ||
    booking.stripe_session_id;

  return (
    <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/admin/bookings"
            className="mb-3 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Bookings
          </Link>

          <p className="text-sm font-medium text-blue-600">
            Administration / Bookings / Details
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Booking Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View complete booking, customer and payment information.
          </p>
        </div>

        <button
          onClick={fetchBooking}
          disabled={loading}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-100 disabled:cursor-not-allowed"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Booking Overview */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <CalendarCheck size={24} />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Booking Reference
                </p>

                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  #{booking._id.slice(-8).toUpperCase()}
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Created on {formatDateTime(booking.createdAt)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <p className="mb-2 text-xs font-medium text-gray-500">
                Booking Status
              </p>
              <StatusBadge status={booking.status} />
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-gray-500">
                Payment Status
              </p>
              <StatusBadge status={booking.paymentStatus} type="payment" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-gray-100 bg-gray-50/70 p-5 sm:grid-cols-3 sm:p-6">
          <InfoItem
            label="Total Amount"
            value={formatCurrency(booking.totalPrice)}
            icon={IndianRupee}
          />

          <InfoItem
            label="Payment Method"
            value={booking.paymentMethod}
            icon={CreditCard}
          />

          <InfoItem
            label="Booking Duration"
            value={`${booking.totalDays || 0} Days`}
            icon={CalendarDays}
          />
        </div>
      </div>

      {/* Customer and Car */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <SectionCard
          title="Customer Information"
          subtitle="Details of the person who booked the car"
          icon={UserRound}
        >
          <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name || "Customer"}
                className="h-16 w-16 rounded-full border border-gray-100 object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <UserRound size={28} />
              </div>
            )}

            <div className="min-w-0">
              <h3 className="break-words font-bold text-gray-900">
                {user.name || "Customer"}
              </h3>
              <p className="mt-1 break-all text-sm text-gray-500">
                {user.email || "—"}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InfoItem
              label="Mobile Number"
              value={user.mobile}
              icon={Phone}
            />

            <InfoItem
              label="Gender"
              value={user.gender}
              icon={UserRound}
            />
          </div>
        </SectionCard>

        <SectionCard
          title="Car Information"
          subtitle="Vehicle selected for this booking"
          icon={CarFront}
        >
          <div className="flex flex-col gap-4 sm:flex-row">
            {car.image ? (
              <img
                src={car.image}
                alt={carName || "Car"}
                className="h-36 w-full rounded-xl object-cover sm:w-44"
              />
            ) : (
              <div className="flex h-36 w-full items-center justify-center rounded-xl bg-gray-100 text-gray-400 sm:w-44">
                <CarFront size={42} />
              </div>
            )}

            <div className="min-w-0">
              <h3 className="text-lg font-bold text-gray-900">
                {carName || "Car information unavailable"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {car.year || "—"} {car.category ? `• ${car.category}` : ""}
              </p>

              <p className="mt-3 text-lg font-bold text-blue-600">
                {formatCurrency(booking.pricePerDay)}
                <span className="text-xs font-medium text-gray-500">
                  {" "} / day
                </span>
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-5 border-t border-gray-100 pt-5">
            <InfoItem
              label="Fuel Type"
              value={car.fuel_type}
              icon={Fuel}
            />

            <InfoItem
              label="Transmission"
              value={car.transmission}
              icon={Settings2}
            />

            <InfoItem
              label="Seating Capacity"
              value={
                car.seating_capacity
                  ? `${car.seating_capacity} Seats`
                  : "—"
              }
              icon={UserRound}
            />

            <InfoItem
              label="Color"
              value={car.color}
              icon={Palette}
            />
          </div>
        </SectionCard>
      </div>

      {/* Vendor Information */}
      <SectionCard
        title="Vendor Information"
        subtitle="Car owner and service provider details"
        icon={Store}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem
            label="Vendor Name"
            value={owner.name}
            icon={UserRound}
          />

          <InfoItem
            label="Business Name"
            value={owner.businessName}
            icon={Store}
          />

          <InfoItem
            label="Email Address"
            value={owner.email}
            icon={Mail}
          />

          <InfoItem
            label="Mobile Number"
            value={owner.mobile}
            icon={Phone}
          />

          <InfoItem
            label="Vendor Status"
            value={owner.verificationStatus}
            icon={ShieldCheck}
          />
        </div>
      </SectionCard>

      {/* Pickup and Return */}
      <SectionCard
        title="Pickup & Return Information"
        subtitle="Booking schedule and pickup location"
        icon={MapPin}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-5">
            <div className="flex items-center gap-2 text-emerald-700">
              <CalendarCheck size={19} />
              <h3 className="font-bold">Pickup Details</h3>
            </div>

            <p className="mt-4 text-xs font-medium text-gray-500">
              Pickup Date
            </p>

            <p className="mt-1 text-lg font-bold text-gray-900">
              {formatDate(booking.pickupDate)}
            </p>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-5">
            <div className="flex items-center gap-2 text-orange-700">
              <CalendarDays size={19} />
              <h3 className="font-bold">Return Details</h3>
            </div>

            <p className="mt-4 text-xs font-medium text-gray-500">
              Return Date
            </p>

            <p className="mt-1 text-lg font-bold text-gray-900">
              {formatDate(booking.returnDate)}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InfoItem
            label="Pickup Location"
            value={booking.pickupLocation}
            icon={MapPin}
          />

          <InfoItem
            label="Customer Contact Number"
            value={booking.mobileNumber}
            icon={Phone}
          />
        </div>

        {booking.specialRequest && (
          <div className="mt-5 rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Special Request
            </p>
            <p className="mt-2 text-sm text-gray-800">
              {booking.specialRequest}
            </p>
          </div>
        )}
      </SectionCard>

      {/* Price Breakdown */}
      <SectionCard
        title="Price Breakdown"
        subtitle="Complete booking amount details"
        icon={Wallet}
      >
        <div className="space-y-4">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">Price per day</span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(booking.pricePerDay)}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">
              Rental duration
            </span>
            <span className="font-semibold text-gray-900">
              {booking.totalDays || 0} Days
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">
              Rental amount
            </span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(
                Number(booking.pricePerDay || 0) *
                Number(booking.totalDays || 0)
              )}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-gray-500">
              Security deposit
            </span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(booking.securityDeposit)}
            </span>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-4">
            <div className="flex items-center justify-between gap-4">
              <span className="font-bold text-gray-900">
                Total Booking Amount
              </span>
              <span className="text-2xl font-bold text-blue-600">
                {formatCurrency(booking.totalPrice)}
              </span>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Payment Information */}
      <SectionCard
        title="Payment Information"
        subtitle="Payment gateway and transaction details"
        icon={CreditCard}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem
            label="Payment Method"
            value={booking.paymentMethod}
            icon={CreditCard}
          />

          <InfoItem
            label="Payment Status"
            value={booking.paymentStatus}
            icon={ShieldCheck}
          />

          <InfoItem
            label="Transaction ID"
            value={transactionId}
            icon={Hash}
          />

          <InfoItem
            label="Razorpay Order ID"
            value={booking.razorpay_order_id}
            icon={Hash}
          />

          <InfoItem
            label="Razorpay Payment ID"
            value={booking.razorpay_payment_id}
            icon={Hash}
          />

          <InfoItem
            label="Stripe Session ID"
            value={booking.stripe_session_id}
            icon={Hash}
          />
        </div>

        <div className="mt-6">
          <Link
            to={`/admin/bookings/${booking._id}/payment`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ReceiptText size={17} />
            View Full Payment Details
          </Link>
        </div>
      </SectionCard>

      {/* Cancellation Information */}
      {booking.status === "cancelled" && (
        <SectionCard
          title="Cancellation Information"
          subtitle="Details related to cancelled booking"
          icon={XCircle}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InfoItem
              label="Cancelled By"
              value={booking.cancelledBy}
              icon={UserRound}
            />

            <InfoItem
              label="Cancelled At"
              value={formatDateTime(booking.cancelledAt)}
              icon={Clock}
            />
          </div>

          {booking.cancellationReason && (
            <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="text-xs font-semibold uppercase text-red-600">
                Cancellation Reason
              </p>

              <p className="mt-2 text-sm text-gray-800">
                {booking.cancellationReason}
              </p>
            </div>
          )}
        </SectionCard>
      )}

      {/* Booking Timeline */}
      <SectionCard
        title="Booking Timeline"
        subtitle="Booking creation and completion information"
        icon={Clock}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InfoItem
            label="Booking Created"
            value={formatDateTime(booking.createdAt)}
            icon={CalendarDays}
          />

          <InfoItem
            label="Last Updated"
            value={formatDateTime(booking.updatedAt)}
            icon={RefreshCw}
          />

          <InfoItem
            label="Completed At"
            value={formatDateTime(booking.completedAt)}
            icon={CheckCircle2}
          />

          <InfoItem
            label="Booking ID"
            value={booking._id}
            icon={Hash}
          />
        </div>
      </SectionCard>

      {/* Footer */}
      <div className="flex flex-wrap gap-3">
        <Link
          to="/admin/bookings"
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <ArrowLeft size={17} />
          Back to All Bookings
        </Link>
      </div>
    </div>
  );
};

export default BookingDetail;
