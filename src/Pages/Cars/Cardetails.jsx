
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CarFront,
  MapPin,
  Fuel,
  Settings2,
  Users,
  CalendarDays,
  Gauge,
  Palette,
  IndianRupee,
  Star,
  ShieldCheck,
  Ban,
  CheckCircle2,
  Building2,
  Mail,
  Phone,
  X,
  AlertTriangle,
  Clock3,
  RefreshCw,
  ImageOff,
  FileText,
  Tag,
} from "lucide-react";

import {
  getAdminCarDetails,
  blockCar,
  unblockCar,
} from "../../Redux/Slices/AdminSlice";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
    <div className="flex items-center gap-2 text-slate-400">
      <Icon size={16} />
      <span className="text-xs font-medium">{label}</span>
    </div>
    <p className="mt-2 break-words text-sm font-bold text-slate-800">
      {value || "N/A"}
    </p>
  </div>
);

const SectionCard = ({ title, subtitle, icon: Icon, children }) => (
  <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
      <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
        <Icon size={19} />
      </div>
      <div>
        <h2 className="font-bold text-slate-900">{title}</h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </section>
);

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

const Cardetails = () => {
  const { carId } = useParams();
  const dispatch = useDispatch();

  const carResponse = useSelector(
    (state) => state.admin.data["admin/getAdminCarDetails"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAdminCarDetails"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getAdminCarDetails"]
  );

  const blockLoading = useSelector(
    (state) => state.admin.loading["admin/blockCar"]
  );

  const unblockLoading = useSelector(
    (state) => state.admin.loading["admin/unblockCar"]
  );

  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState("");

  const car = carResponse?.car;
  const owner = car?.owner;

  const fetchCarDetails = useCallback(async () => {
    if (!carId) return;

    try {
      await dispatch(getAdminCarDetails({ carId })).unwrap();
    } catch (err) {
      toast.error(
        typeof err === "string" ? err : "Unable to fetch car details"
      );
    }
  }, [dispatch, carId]);

  useEffect(() => {
    fetchCarDetails();
  }, [fetchCarDetails]);

  const handleStatusAction = async () => {
    if (!car) return;

    if (!car.isBlocked && reason.trim().length > 500) {
      toast.error("Block reason cannot exceed 500 characters");
      return;
    }

    try {
      if (car.isBlocked) {
        await dispatch(unblockCar({ carId })).unwrap();
        toast.success("Car unblocked successfully");
      } else {
        await dispatch(
          blockCar({
            carId,
            reason: reason.trim(),
          })
        ).unwrap();

        toast.success("Car blocked successfully");
      }

      setShowModal(false);
      setReason("");
      await fetchCarDetails();
    } catch (err) {
      toast.error(
        typeof err === "string" ? err : "Unable to update car status"
      );
    }
  };

  if (loading && !car) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-slate-50">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
        <p className="text-sm font-medium text-slate-500">
          Loading car details...
        </p>
      </div>
    );
  }

  if (error && !car) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
        <div className="rounded-full bg-red-50 p-4 text-red-500">
          <AlertTriangle size={28} />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Unable to load car details
        </h2>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          {typeof error === "string" ? error : "Something went wrong. Please try again."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={fetchCarDetails}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
          <Link
            to="/admin/cars"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Cars
          </Link>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
        <CarFront size={38} className="text-slate-300" />
        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Car not found
        </h2>
        <Link
          to="/admin/cars"
          className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Cars
        </Link>
      </div>
    );
  }

  const isActionLoading = blockLoading || unblockLoading;

  return (
    <div className="min-h-screen space-y-6 bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      {/* Breadcrumb and Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link to="/admin/dashboard" className="hover:text-blue-600">
              Admin
            </Link>
            <span>/</span>
            <Link to="/admin/cars" className="hover:text-blue-600">
              Cars
            </Link>
            <span>/</span>
            <span className="font-medium text-blue-600">Car Details</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Car Details
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Complete vehicle and vendor information.
          </p>
        </div>

        <Link
          to="/admin/cars"
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100"
        >
          <ArrowLeft size={17} />
          Back to Cars
        </Link>
      </div>

      {/* Car Hero */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative min-h-[250px] bg-slate-100 sm:min-h-[350px]">
            {car.image ? (
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[250px] items-center justify-center text-slate-400">
                <ImageOff size={45} />
              </div>
            )}

            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <StatusBadge type={car.isBlocked ? "danger" : "success"}>
                {car.isBlocked ? "Blocked" : "Active Listing"}
              </StatusBadge>

              <StatusBadge type={car.isAvailable ? "success" : "warning"}>
                {car.isAvailable ? "Available" : "Unavailable"}
              </StatusBadge>
            </div>
          </div>

          <div className="flex flex-col justify-center p-5 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
              <CarFront size={17} />
              {car.category || "Vehicle"}
            </div>

            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              {car.brand} {car.model}
            </h2>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} />
              {car.location || "Location not provided"}
            </p>

            <div className="mt-5 flex flex-wrap items-end gap-2">
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{formatPrice(car.pricePerDay)}
              </span>
              <span className="pb-1 text-sm text-slate-500">/ day</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Rating</p>
                <p className="mt-1 flex items-center gap-1.5 font-bold text-slate-900">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  {Number(car.rating || 0).toFixed(1)}
                  <span className="text-xs font-normal text-slate-400">
                    ({car.totalReviews || 0} reviews)
                  </span>
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Manufacturing Year</p>
                <p className="mt-1 font-bold text-slate-900">
                  {car.year || "N/A"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowModal(true)}
              disabled={isActionLoading}
              className={`mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
                car.isBlocked
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {car.isBlocked ? (
                <>
                  <CheckCircle2 size={17} />
                  Unblock Car
                </>
              ) : (
                <>
                  <Ban size={17} />
                  Block Car
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <SectionCard
        title="Vehicle Specifications"
        subtitle="Technical information about this vehicle"
        icon={Settings2}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Tag} label="Brand" value={car.brand} />
          <InfoCard icon={CarFront} label="Model" value={car.model} />
          <InfoCard icon={CalendarDays} label="Year" value={car.year} />
          <InfoCard icon={Tag} label="Category" value={car.category} />
          <InfoCard
            icon={Users}
            label="Seating Capacity"
            value={car.seating_capacity ? `${car.seating_capacity} Seats` : "N/A"}
          />
          <InfoCard icon={Fuel} label="Fuel Type" value={car.fuel_type} />
          <InfoCard
            icon={Settings2}
            label="Transmission"
            value={car.transmission}
          />
          <InfoCard icon={Palette} label="Color" value={car.color} />
          <InfoCard
            icon={Gauge}
            label="Mileage"
            value={car.mileage ? `${car.mileage}` : "N/A"}
          />
          <InfoCard
            icon={IndianRupee}
            label="Price Per Day"
            value={`₹${formatPrice(car.pricePerDay)}`}
          />
          <InfoCard
            icon={Star}
            label="Total Reviews"
            value={car.totalReviews ?? 0}
          />
          <InfoCard
            icon={ShieldCheck}
            label="Featured"
            value={car.isFeatured ? "Yes" : "No"}
          />
        </div>
      </SectionCard>

      {/* Description and Features */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="Car Description"
          subtitle="Description provided by the vendor"
          icon={FileText}
        >
          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
            {car.description || "No description provided."}
          </p>
        </SectionCard>

        <SectionCard
          title="Car Features"
          subtitle="Available features in this vehicle"
          icon={ShieldCheck}
        >
          {car.features?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {car.features.map((feature, index) => (
                <span
                  key={`${feature}-${index}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                >
                  <CheckCircle2 size={15} />
                  {feature}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No features listed for this car.
            </p>
          )}
        </SectionCard>
      </div>

      {/* Location */}
      <SectionCard
        title="Vehicle Location"
        subtitle="Address provided for this vehicle"
        icon={MapPin}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard
            icon={MapPin}
            label="Location"
            value={car.location}
          />
          <InfoCard
            icon={Building2}
            label="Address Line 1"
            value={car.addressLine1}
          />
          <InfoCard
            icon={Building2}
            label="Address Line 2"
            value={car.addressLine2}
          />
          <InfoCard
            icon={MapPin}
            label="Pincode"
            value={car.pincode}
          />
        </div>
      </SectionCard>

      {/* Vendor */}
      <SectionCard
        title="Vendor Information"
        subtitle="Owner of this vehicle"
        icon={Building2}
      >
        {owner ? (
          <div className="space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-blue-50 text-blue-600">
                {owner.businessLogo ? (
                  <img
                    src={owner.businessLogo}
                    alt={owner.businessName || "Vendor"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building2 size={27} />
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {owner.businessName || owner.name || "Vendor"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {owner.name || "N/A"}
                </p>
                <div className="mt-2">
                  <StatusBadge
                    type={
                      owner.verificationStatus === "Approved"
                        ? "success"
                        : "warning"
                    }
                  >
                    {owner.verificationStatus || "Status not available"}
                  </StatusBadge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <InfoCard
                icon={Mail}
                label="Vendor Email"
                value={owner.email}
              />
              <InfoCard
                icon={Phone}
                label="Vendor Mobile"
                value={owner.mobile}
              />
              <InfoCard
                icon={Mail}
                label="Business Email"
                value={owner.businessEmail}
              />
              <InfoCard
                icon={Phone}
                label="Business Mobile"
                value={owner.businessMobile}
              />
              <InfoCard
                icon={Building2}
                label="Business Name"
                value={owner.businessName}
              />
              <InfoCard
                icon={ShieldCheck}
                label="Vendor Account"
                value={owner.isBlocked ? "Blocked" : "Active"}
              />
            </div>

            {owner.businessDescription && (
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  Business Description
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {owner.businessDescription}
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Vendor information is not available.
          </p>
        )}
      </SectionCard>

      {/* Listing Information */}
      <SectionCard
        title="Listing Information"
        subtitle="Car listing and blocking information"
        icon={Clock3}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard
            icon={CalendarDays}
            label="Listed On"
            value={formatDate(car.createdAt)}
          />
          <InfoCard
            icon={RefreshCw}
            label="Last Updated"
            value={formatDate(car.updatedAt)}
          />
          <InfoCard
            icon={ShieldCheck}
            label="Listing Status"
            value={car.isBlocked ? "Blocked" : "Active"}
          />
          <InfoCard
            icon={CheckCircle2}
            label="Availability"
            value={car.isAvailable ? "Available" : "Unavailable"}
          />
          <InfoCard
            icon={Clock3}
            label="Blocked At"
            value={car.blockedAt ? formatDate(car.blockedAt) : "Not blocked"}
          />
        </div>

        {car.isBlocked && car.blockReason && (
          <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4">
            <p className="text-xs font-bold text-red-700">Block Reason</p>
            <p className="mt-1 text-sm text-red-600">{car.blockReason}</p>
          </div>
        )}
      </SectionCard>

      {/* Block / Unblock Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div
                className={`rounded-xl p-3 ${
                  car.isBlocked
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {car.isBlocked ? (
                  <CheckCircle2 size={23} />
                ) : (
                  <AlertTriangle size={23} />
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setReason("");
                }}
                className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              {car.isBlocked ? "Unblock this car?" : "Block this car?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {car.isBlocked
                ? "This car will become active again after unblocking."
                : `Are you sure you want to block ${car.brand} ${car.model}?`}
            </p>

            {!car.isBlocked && (
              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Block Reason{" "}
                  <span className="font-normal text-slate-400">
                    (Optional)
                  </span>
                </label>

                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={4}
                  maxLength={500}
                  placeholder="Enter the reason for blocking this car..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {reason.length}/500 characters
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setReason("");
                }}
                disabled={isActionLoading}
                className="cursor-pointer rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleStatusAction}
                disabled={isActionLoading || (!car.isBlocked && reason.length > 500)}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  car.isBlocked
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {isActionLoading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Please wait...
                  </>
                ) : car.isBlocked ? (
                  "Yes, Unblock"
                ) : (
                  "Yes, Block Car"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cardetails;
