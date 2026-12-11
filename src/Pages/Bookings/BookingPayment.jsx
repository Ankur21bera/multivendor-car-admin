
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  IndianRupee,
  ReceiptText,
  CalendarDays,
  CheckCircle2,
  Clock,
  XCircle,
  RefreshCw,
  Hash,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { getAdminBookingPayment } from "../../Redux/Slices/AdminSlice";

const formatDate = (date) => {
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

const PaymentStatus = ({ status }) => {
  const value = String(status || "unknown").toLowerCase();

  const config = {
    paid: {
      icon: CheckCircle2,
      style: "bg-emerald-50 text-emerald-700 border-emerald-200",
      label: "Paid",
    },
    pending: {
      icon: Clock,
      style: "bg-amber-50 text-amber-700 border-amber-200",
      label: "Pending",
    },
    failed: {
      icon: XCircle,
      style: "bg-red-50 text-red-700 border-red-200",
      label: "Failed",
    },
    refunded: {
      icon: RefreshCw,
      style: "bg-purple-50 text-purple-700 border-purple-200",
      label: "Refunded",
    },
  };

  const current = config[value] || {
    icon: AlertCircle,
    style: "bg-gray-100 text-gray-600 border-gray-200",
    label: value,
  };

  const Icon = current.icon;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold capitalize ${current.style}`}
    >
      <Icon size={16} />
      {current.label}
    </span>
  );
};

const DetailItem = ({ label, value, icon: Icon }) => (
  <div className="rounded-xl border border-gray-100 bg-white p-4">
    <div className="flex items-center gap-2 text-gray-400">
      {Icon && <Icon size={16} />}
      <p className="text-xs font-semibold uppercase tracking-wide">
        {label}
      </p>
    </div>

    <p className="mt-2 break-all text-sm font-semibold text-gray-900">
      {value || "—"}
    </p>
  </div>
);

const BookingPayment = () => {
  const dispatch = useDispatch();
  const { bookingId } = useParams();

  const paymentData = useSelector(
    (state) => state.admin.data["admin/getAdminBookingPayment"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAdminBookingPayment"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getAdminBookingPayment"]
  );

  const fetchPayment = () => {
    if (bookingId) {
      dispatch(getAdminBookingPayment({ bookingId }));
    }
  };

  useEffect(() => {
    fetchPayment();
  }, [dispatch, bookingId]);

  // API response may return booking directly or inside payment/booking.
  const booking =
    paymentData?.booking ||
    paymentData?.payment ||
    paymentData?.data?.booking ||
    paymentData?.data?.payment ||
    paymentData?.data ||
    paymentData;

  if (loading && !paymentData) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
        <p className="text-sm text-gray-500">Loading payment details...</p>
      </div>
    );
  }

  if (error && !paymentData) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <AlertCircle size={42} className="text-red-500" />

        <h2 className="mt-3 text-lg font-bold text-gray-900">
          Unable to load payment details
        </h2>

        <p className="mt-1 text-sm text-gray-500">{error}</p>

        <button
          onClick={fetchPayment}
          className="mt-5 cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <ReceiptText size={42} className="text-gray-300" />
        <h2 className="mt-3 font-bold text-gray-900">
          Payment details not found
        </h2>

        <Link
          to="/admin/bookings"
          className="mt-4 cursor-pointer text-sm font-semibold text-blue-600 hover:underline"
        >
          Back to Bookings
        </Link>
      </div>
    );
  }

  const paymentStatus = booking.paymentStatus;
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
            to={`/admin/bookings/${bookingId}`}
            className="mb-3 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Booking Details
          </Link>

          <p className="text-sm font-medium text-blue-600">
            Administration / Bookings / Payment
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Payment Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View transaction and payment information.
          </p>
        </div>

        <button
          onClick={fetchPayment}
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

      {/* Payment Hero */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-blue-200">
              <CreditCard size={20} />
              <span className="text-sm font-medium">
                Total Booking Payment
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {formatCurrency(booking.totalPrice)}
            </h2>

            <p className="mt-2 text-sm text-blue-200">
              Booking ID: #{booking._id?.slice(-8).toUpperCase() || bookingId}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <PaymentStatus status={paymentStatus} />

            <p className="text-sm text-blue-200">
              Payment Method: {booking.paymentMethod || "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DetailItem
          label="Total Amount"
          value={formatCurrency(booking.totalPrice)}
          icon={IndianRupee}
        />

        <DetailItem
          label="Price Per Day"
          value={formatCurrency(booking.pricePerDay)}
          icon={CreditCard}
        />

        <DetailItem
          label="Security Deposit"
          value={formatCurrency(booking.securityDeposit)}
          icon={ShieldCheck}
        />

        <DetailItem
          label="Total Days"
          value={`${booking.totalDays || 0} Days`}
          icon={CalendarDays}
        />
      </div>

      {/* Transaction Details */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <ReceiptText size={21} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Transaction Information
            </h2>
            <p className="text-xs text-gray-500">
              Payment gateway and transaction details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DetailItem
            label="Payment Method"
            value={booking.paymentMethod}
            icon={CreditCard}
          />

          <DetailItem
            label="Payment Status"
            value={booking.paymentStatus}
            icon={ShieldCheck}
          />

          <DetailItem
            label="Transaction ID"
            value={transactionId}
            icon={Hash}
          />

          <DetailItem
            label="Razorpay Order ID"
            value={booking.razorpay_order_id}
            icon={Hash}
          />

          <DetailItem
            label="Razorpay Payment ID"
            value={booking.razorpay_payment_id}
            icon={Hash}
          />

          <DetailItem
            label="Stripe Session ID"
            value={booking.stripe_session_id}
            icon={Hash}
          />

          <DetailItem
            label="Booking Created"
            value={formatDate(booking.createdAt)}
            icon={CalendarDays}
          />

          <DetailItem
            label="Last Updated"
            value={formatDate(booking.updatedAt)}
            icon={Clock}
          />
        </div>
      </div>

      {/* Booking Information */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="mb-5 font-bold text-gray-900">
          Related Booking Information
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DetailItem
            label="Customer"
            value={booking.user?.name}
          />

          <DetailItem
            label="Customer Email"
            value={booking.user?.email}
          />

          <DetailItem
            label="Car"
            value={`${booking.car?.brand || ""} ${booking.car?.model || ""}`.trim()}
          />

          <DetailItem
            label="Vendor"
            value={
              booking.owner?.businessName ||
              booking.owner?.name
            }
          />

          <DetailItem
            label="Pickup Date"
            value={formatDate(booking.pickupDate)}
          />

          <DetailItem
            label="Return Date"
            value={formatDate(booking.returnDate)}
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to={`/admin/bookings/${bookingId}`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View Full Booking
          </Link>

          <Link
            to="/admin/bookings"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            All Bookings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingPayment;
