
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Star,
  UserRound,
  CarFront,
  Store,
  CalendarDays,
  MapPin,
  Mail,
  Phone,
  Trash2,
  MessageSquare,
  CreditCard,
  AlertTriangle,
  RefreshCw
} from "lucide-react";
import {
  getAdminReviewDetails,
  deleteAdminReview
} from "../../Redux/Slices/AdminSlice";

const ReviewDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { reviewId } = useParams();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const reviewData = useSelector(
    (state) => state.admin.data["admin/getAdminReviewDetails"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAdminReviewDetails"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getAdminReviewDetails"]
  );

  const review =
    reviewData?.review ||
    reviewData?.data?.review ||
    reviewData?.data ||
    reviewData;

  useEffect(() => {
    if (reviewId) {
      dispatch(getAdminReviewDetails({ reviewId }));
    }
  }, [dispatch, reviewId]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const formatDateOnly = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  const renderStars = (value) => {
    const count = Number(value) || 0;

    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={22}
            className={
              star <= count
                ? "fill-amber-400 text-amber-400"
                : "text-gray-300"
            }
          />
        ))}
      </div>
    );
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);

      const result = await dispatch(
        deleteAdminReview({ reviewId })
      );

      if (deleteAdminReview.fulfilled.match(result)) {
        toast.success(
          result.payload?.message || "Review deleted successfully"
        );
        navigate("/admin/reviews");
      } else {
        toast.error(
          result.payload || "Unable to delete review"
        );
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading && !review?._id) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-gray-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  if (error && !review?._id) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-gray-50 px-4 text-center">
        <AlertTriangle size={40} className="text-red-500" />
        <h2 className="mt-4 text-xl font-bold text-gray-900">
          Unable to Load Review
        </h2>
        <p className="mt-2 text-sm text-gray-500">{error}</p>

        <button
          onClick={() => dispatch(getAdminReviewDetails({ reviewId }))}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  if (!review?._id) return null;

  const user = review.user || {};
  const car = review.car || {};
  const owner = review.owner || {};
  const booking = review.booking || {};

  const carName = `${car.brand || ""} ${car.model || ""}`.trim();

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/admin/reviews"
            className="mb-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Reviews
          </Link>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Review Details
          </h1>

          <p className="mt-1 break-all text-sm text-gray-500">
            Review ID: {review._id}
          </p>
        </div>

        <button
          onClick={() => setShowDeleteModal(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
        >
          <Trash2 size={17} />
          Delete Review
        </button>
      </div>

      {/* Review Summary */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-blue-100">
                Customer Rating
              </p>

              <div className="mt-3 flex items-center gap-3">
                <span className="text-5xl font-bold">
                  {review.rating || 0}
                </span>
                <div>
                  {renderStars(review.rating)}
                  <p className="mt-1 text-xs text-blue-100">
                    Out of 5 stars
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-4">
              <MessageSquare size={32} className="text-white" />
              <p className="mt-2 text-sm font-semibold">
                Customer Feedback
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Review Comment
          </p>

          <p className="mt-3 text-lg leading-8 text-gray-800">
            {review.comment || "No comment provided."}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={16} />
            Submitted on {formatDate(review.createdAt)}
          </div>
        </div>
      </div>

      {/* Customer and Vendor */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Customer */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <UserRound size={21} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Customer Details</h2>
              <p className="text-xs text-gray-500">Review submitted by</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500">Full Name</p>
              <p className="mt-1 font-semibold text-gray-900">
                {user.name || "N/A"}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={17} className="mt-0.5 text-gray-400" />
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Email Address</p>
                <p className="break-all text-sm font-medium text-gray-800">
                  {user.email || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={17} className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Mobile Number</p>
                <p className="text-sm font-medium text-gray-800">
                  {user.mobile || "N/A"}
                </p>
              </div>
            </div>

            {user._id && (
              <Link
                to={`/admin/users/${user._id}`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
              >
                View Customer
              </Link>
            )}
          </div>
        </div>

        {/* Vendor */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Store size={21} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Vendor Details</h2>
              <p className="text-xs text-gray-500">Car owner information</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500">Vendor Name</p>
              <p className="mt-1 font-semibold text-gray-900">
                {owner.name || "N/A"}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Store size={17} className="mt-0.5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Business Name</p>
                <p className="text-sm font-medium text-gray-800">
                  {owner.businessName || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={17} className="mt-0.5 text-gray-400" />
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Email</p>
                <p className="break-all text-sm font-medium text-gray-800">
                  {owner.email || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={17} className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Mobile</p>
                <p className="text-sm font-medium text-gray-800">
                  {owner.mobile || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Car Details */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <CarFront size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Reviewed Car</h2>
            <p className="text-xs text-gray-500">Vehicle information</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row">
          {car.image && (
            <img
              src={car.image}
              alt={carName || "Car"}
              className="h-44 w-full rounded-xl border border-gray-100 object-cover sm:w-64"
            />
          )}

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-gray-500">Car Name</p>
              <p className="mt-1 font-semibold text-gray-900">
                {carName || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Brand</p>
              <p className="mt-1 font-semibold text-gray-900">
                {car.brand || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Model</p>
              <p className="mt-1 font-semibold text-gray-900">
                {car.model || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="mt-1 flex items-center gap-1 font-semibold text-gray-900">
                <MapPin size={15} className="text-gray-400" />
                {car.location || "N/A"}
              </p>
            </div>

            {car._id && (
              <div className="sm:col-span-2">
                <Link
                  to={`/admin/cars/${car._id}`}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                >
                  View Car Details
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Details */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
            <CreditCard size={21} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Related Booking</h2>
            <p className="text-xs text-gray-500">
              Booking associated with this review
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-gray-500">Booking ID</p>
            <p className="mt-1 break-all text-sm font-semibold text-gray-900">
              {booking._id || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Pickup Date</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {formatDateOnly(booking.pickupDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Return Date</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {formatDateOnly(booking.returnDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Booking Status</p>
            <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
              {booking.status || "N/A"}
            </span>
          </div>
        </div>

        {booking._id && (
          <Link
            to={`/admin/bookings/${booking._id}`}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
          >
            View Booking Details
          </Link>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle size={28} />
            </div>

            <h2 className="mt-4 text-center text-xl font-bold text-gray-900">
              Delete This Review?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to permanently delete this review?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                disabled={deleting}
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 cursor-pointer rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                disabled={deleting}
                onClick={handleDelete}
                className="flex-1 cursor-pointer rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewDetails;
