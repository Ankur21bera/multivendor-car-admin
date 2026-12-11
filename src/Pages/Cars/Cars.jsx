
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Search,
  CarFront,
  MapPin,
  Fuel,
  Settings2,
  Users,
  Eye,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  SlidersHorizontal,
  X,
  ImageOff,
  IndianRupee,
  ShieldCheck,
  Ban,
  CheckCircle2,
} from "lucide-react";
import { getAllCars } from "../../Redux/Slices/AdminSlice";

const categories = [
  "SUV",
  "SEDAN",
  "HATCHBACK",
  "LUXURY",
  "SPORTS",
  "CONVERTIBLE",
  "ELECTRIC",
  "VAN",
];

const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];

const transmissions = ["Manual", "Automatic", "Semi-Automatic"];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const StatusBadge = ({ children, type = "default" }) => {
  const styles = {
    success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    danger: "bg-red-50 text-red-700 ring-red-200",
    warning: "bg-amber-50 text-amber-700 ring-amber-200",
    default: "bg-slate-100 text-slate-600 ring-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${styles[type]}`}
    >
      {children}
    </span>
  );
};

const Cars = () => {
  const dispatch = useDispatch();

  const carsResponse = useSelector(
    (state) => state.admin.data["admin/getAllCars"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAllCars"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getAllCars"]
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [availability, setAvailability] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const limit = 8;

  useEffect(() => {
    dispatch(
      getAllCars({
        page,
        limit,
        search: search.trim(),
        category,
        fuel_type: fuelType,
        transmission,
        availability,
        status,
      })
    );
  }, [
    dispatch,
    page,
    search,
    category,
    fuelType,
    transmission,
    availability,
    status,
  ]);

  const cars = carsResponse?.cars || [];
  const totalCars = carsResponse?.totalCars || 0;
  const totalPages = carsResponse?.totalPages || 1;
  const currentPage = carsResponse?.currentPage || page;

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setFuelType("");
    setTransmission("");
    setAvailability("");
    setStatus("");
    setPage(1);
  };

  const hasFilters =
    search ||
    category ||
    fuelType ||
    transmission ||
    availability ||
    status;

  return (
    <div className="min-h-screen space-y-6 bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
            <span>Admin</span>
            <span>/</span>
            <span className="text-blue-600">Cars</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Cars Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage all listed vehicles, availability and car status.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            dispatch(
              getAllCars({
                page,
                limit,
                search: search.trim(),
                category,
                fuel_type: fuelType,
                transmission,
                availability,
                status,
              })
            )
          }
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Cars
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {loading && !carsResponse ? "—" : totalCars}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <CarFront size={25} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Total vehicles registered on the platform
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Current Page
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {currentPage}{" "}
                <span className="text-lg font-medium text-slate-400">
                  / {totalPages}
                </span>
              </h2>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <SlidersHorizontal size={25} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Showing {cars.length} vehicles on this page
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={19} className="text-blue-600" />
            <h2 className="font-bold text-slate-900">Search & Filters</h2>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
            >
              <X size={15} />
              Clear all
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Search */}
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search brand, model, location..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={fuelType}
            onChange={(e) => {
              setFuelType(e.target.value);
              setPage(1);
            }}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Fuel Types</option>
            {fuelTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={transmission}
            onChange={(e) => {
              setTransmission(e.target.value);
              setPage(1);
            }}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Transmissions</option>
            {transmissions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={availability}
            onChange={(e) => {
              setAvailability(e.target.value);
              setPage(1);
            }}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Availability</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Car Status</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      {/* Cars Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-bold text-slate-900">All Vehicles</h2>
            <p className="mt-1 text-xs text-slate-500">
              Vehicle information and listing status
            </p>
          </div>
          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
            {totalCars} Cars
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="text-sm font-medium text-slate-500">
              Loading cars...
            </p>
          </div>
        ) : error ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
            <div className="rounded-full bg-red-50 p-4 text-red-500">
              <Ban size={26} />
            </div>
            <h3 className="mt-4 font-bold text-slate-800">
              Unable to load cars
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500">
              {typeof error === "string" ? error : "Something went wrong. Please try again."}
            </p>
            <button
              type="button"
              onClick={() =>
                dispatch(
                  getAllCars({
                    page,
                    limit,
                    search: search.trim(),
                    category,
                    fuel_type: fuelType,
                    transmission,
                    availability,
                    status,
                  })
                )
              }
              className="mt-4 cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        ) : cars.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
            <div className="rounded-full bg-slate-100 p-4 text-slate-400">
              <CarFront size={30} />
            </div>
            <h3 className="mt-4 font-bold text-slate-800">
              No cars found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Vehicle</th>
                    <th className="px-5 py-4">Vendor</th>
                    <th className="px-5 py-4">Specifications</th>
                    <th className="px-5 py-4">Price / Day</th>
                    <th className="px-5 py-4">Availability</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {cars.map((car) => (
                    <tr
                      key={car._id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                            {car.image ? (
                              <img
                                src={car.image}
                                alt={`${car.brand} ${car.model}`}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-slate-400">
                                <ImageOff size={20} />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">
                              {car.brand} {car.model}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {car.year || "N/A"} · {car.category || "N/A"}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                              <MapPin size={12} />
                              {car.location || "Location not provided"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-800">
                          {car.owner?.name || "Unknown Vendor"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {car.owner?.businessName || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="space-y-1.5 text-xs text-slate-600">
                          <p className="flex items-center gap-2">
                            <Fuel size={14} className="text-slate-400" />
                            {car.fuel_type || "N/A"}
                          </p>
                          <p className="flex items-center gap-2">
                            <Settings2 size={14} className="text-slate-400" />
                            {car.transmission || "N/A"}
                          </p>
                          <p className="flex items-center gap-2">
                            <Users size={14} className="text-slate-400" />
                            {car.seating_capacity || "N/A"} Seats
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="flex items-center gap-1 font-bold text-slate-900">
                          <IndianRupee size={15} />
                          {formatPrice(car.pricePerDay)}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          per day
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        {car.isAvailable ? (
                          <StatusBadge type="success">
                            Available
                          </StatusBadge>
                        ) : (
                          <StatusBadge type="warning">
                            Unavailable
                          </StatusBadge>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {car.isBlocked ? (
                          <StatusBadge type="danger">Blocked</StatusBadge>
                        ) : (
                          <StatusBadge type="success">Active</StatusBadge>
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <Link
                          to={`/admin/cars/${car._id}`}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                        >
                          <Eye size={15} />
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {cars.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-800">
                  {totalCars}
                </span>{" "}
                cars
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <span className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-bold text-white">
                  {currentPage}
                </span>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <p className="text-center text-xs text-slate-400">
        Admin Panel · Cars Management
      </p>
    </div>
  );
};

export default Cars;
