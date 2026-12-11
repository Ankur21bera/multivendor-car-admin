
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Search,
  Star,
  Eye,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Filter,
  CalendarDays
} from "lucide-react";
import { getAllAdminReviews } from "../../Redux/Slices/AdminSlice";

const Reviews = () => {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const reviewData = useSelector(
    (state) => state.admin.data["admin/getAllAdminReviews"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAllAdminReviews"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getAllAdminReviews"]
  );

  const reviews = reviewData?.reviews || [];
  const totalReviews = reviewData?.totalReviews || 0;
  const totalPages = reviewData?.totalPages || 1;

  const fetchReviews = () => {
    dispatch(
      getAllAdminReviews({
        page,
        limit,
        search: search.trim() || undefined,
        rating: rating || undefined
      })
    );
  };

  useEffect(() => {
    fetchReviews();
  }, [page, search, rating]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleRating = (value) => {
    setRating(value);
    setPage(1);
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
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
            size={15}
            className={
              star <= count
                ? "fill-amber-400 text-amber-400"
                : "text-gray-300"
            }
          />
        ))}
        <span className="ml-1 text-sm font-semibold text-gray-700">
          {count}/5
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-gray-800">Reviews</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Reviews Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor customer feedback and manage submitted reviews.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchReviews}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Reviews
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {totalReviews}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <MessageSquare size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Current Page
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {page} <span className="text-lg text-gray-400">/ {totalPages}</span>
              </h2>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-500">
              <Star size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-900">Search & Filters</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search customer, car, vendor or comment..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={rating}
            onChange={(e) => handleRating(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          >
            <option value="">All Ratings</option>
            <option value="5">5 Star</option>
            <option value="4">4 Star</option>
            <option value="3">3 Star</option>
            <option value="2">2 Star</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">Customer Reviews</h2>
            <p className="mt-1 text-xs text-gray-500">
              Showing {reviews.length} of {totalReviews} reviews
            </p>
          </div>
        </div>

        {loading && (
          <div className="flex min-h-52 items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          </div>
        )}

        {!loading && error && (
          <div className="p-8 text-center">
            <p className="font-medium text-red-600">{error}</p>
            <button
              onClick={fetchReviews}
              className="mt-3 cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && reviews.length === 0 && (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="rounded-full bg-gray-100 p-4 text-gray-400">
              <MessageSquare size={30} />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">
              No Reviews Found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or rating filter.
            </p>
          </div>
        )}

        {!loading && !error && reviews.length > 0 && (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Customer</th>
                    <th className="px-5 py-4 font-semibold">Car</th>
                    <th className="px-5 py-4 font-semibold">Vendor</th>
                    <th className="px-5 py-4 font-semibold">Rating</th>
                    <th className="px-5 py-4 font-semibold">Comment</th>
                    <th className="px-5 py-4 font-semibold">Date</th>
                    <th className="px-5 py-4 text-right font-semibold">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {reviews.map((review) => (
                    <tr key={review._id} className="transition hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {review.user?.name || "Unknown"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {review.user?.email || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {review.car
                            ? `${review.car.brand || ""} ${review.car.model || ""}`.trim()
                            : "Car unavailable"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-700">
                        {review.owner?.name || "Unknown"}
                      </td>

                      <td className="px-5 py-4">
                        {renderStars(review.rating)}
                      </td>

                      <td className="max-w-56 px-5 py-4">
                        <p className="truncate text-sm text-gray-600">
                          {review.comment || "No comment"}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500">
                        {formatDate(review.createdAt)}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <Link
                          to={`/admin/reviews/${review._id}`}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                        >
                          <Eye size={16} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="space-y-3 p-4 lg:hidden">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {review.user?.name || "Unknown Customer"}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {review.user?.email || "N/A"}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                      {review.rating || 0}/5
                    </span>
                  </div>

                  <div className="mt-3">
                    {renderStars(review.rating)}
                  </div>

                  <div className="mt-3 space-y-1 text-sm text-gray-600">
                    <p>
                      <span className="font-medium text-gray-800">Car:</span>{" "}
                      {review.car
                        ? `${review.car.brand || ""} ${review.car.model || ""}`.trim()
                        : "Unavailable"}
                    </p>
                    <p>
                      <span className="font-medium text-gray-800">Vendor:</span>{" "}
                      {review.owner?.name || "Unknown"}
                    </p>
                    <p className="line-clamp-2">
                      <span className="font-medium text-gray-800">Comment:</span>{" "}
                      {review.comment || "No comment"}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <CalendarDays size={14} />
                      {formatDate(review.createdAt)}
                    </span>

                    <Link
                      to={`/admin/reviews/${review._id}`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                    >
                      <Eye size={15} />
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {!loading && !error && totalReviews > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
            <p className="text-sm text-gray-500">
              Page <span className="font-semibold text-gray-800">{page}</span>{" "}
              of <span className="font-semibold text-gray-800">{totalPages}</span>
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;
