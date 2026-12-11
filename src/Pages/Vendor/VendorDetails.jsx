
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getVendorDetails,
  approveVendor,
  rejectVendor,
  blockVendor,
  unblockVendor,
} from "../../Redux/Slices/AdminSlice";

import {
  ArrowLeft,
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  CalendarDays,
  ShieldCheck,
  ShieldAlert,
  CheckCircle,
  XCircle,
  Ban,
  RefreshCw,
  AlertCircle,
  X,
  BriefcaseBusiness,
} from "lucide-react";

// ================= STATUS BADGE =================

const StatusBadge = ({ status }) => {
  const styles = {
    Pending: "bg-amber-50 text-amber-700 ring-amber-200",
    Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Rejected: "bg-red-50 text-red-700 ring-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
        styles[status] || "bg-gray-100 text-gray-600 ring-gray-200"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
};

// ================= INFORMATION ITEM =================

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex min-w-0 items-start gap-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500">
      <Icon size={18} />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium text-gray-400">{label}</p>

      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value !== undefined && value !== null && value !== ""
          ? String(value)
          : "Not provided"}
      </p>
    </div>
  </div>
);

// ================= ADDRESS CARD =================

const AddressCard = ({ title, address }) => {
  const fullAddress =
    address && typeof address === "object"
      ? [
          address.street,
          address.city,
          address.district,
          address.state,
          address.pincode,
        ]
            .filter(Boolean)
            .join(", ")
      : typeof address === "string"
        ? address
        : "";

  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
      <div className="mb-3 flex items-center gap-2">
        <MapPin size={18} className="text-indigo-600" />
        <h4 className="text-sm font-bold text-gray-800">{title}</h4>
      </div>

      <p className="break-words text-sm leading-6 text-gray-600">
        {fullAddress || "Address not provided"}
      </p>
    </div>
  );
};

// ================= CONFIRMATION MODAL =================

const ConfirmModal = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  loading,
  danger,
}) => {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              danger
                ? "bg-red-50 text-red-600"
                : "bg-indigo-50 text-indigo-600"
            }`}
          >
            <ShieldAlert size={24} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="cursor-pointer rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 disabled:cursor-not-allowed"
          >
            <X size={20} />
          </button>
        </div>

        <h3 className="mt-5 text-xl font-bold text-gray-900">{title}</h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          {description}
        </p>

        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 cursor-pointer rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
              danger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// ================= MAIN COMPONENT =================

const VendorDetails = () => {
  const dispatch = useDispatch();
  const { vendorId } = useParams();

  const response = useSelector(
    (state) => state.admin.data["admin/getVendorDetails"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getVendorDetails"]
  );

  const error = useSelector(
    (state) => state.admin.errors["admin/getVendorDetails"]
  );

  const vendor = response?.vendor;

  const [modal, setModal] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // ================= FETCH VENDOR =================

  const fetchVendor = useCallback(async () => {
    if (!vendorId) {
      return;
    }

    try {
      await dispatch(getVendorDetails({ vendorId })).unwrap();
    } catch (err) {
      // Redux error state handles the error display.
    }
  }, [dispatch, vendorId]);

  useEffect(() => {
    fetchVendor();
  }, [fetchVendor]);

  // ================= OPEN ACTION MODAL =================

  const openActionModal = (action) => {
    const config = {
      approve: {
        title: "Approve Vendor?",
        description: `Are you sure you want to approve ${vendor?.name}?`,
        confirmText: "Yes, Approve",
        danger: false,
      },

      reject: {
        title: "Reject Vendor?",
        description: `Are you sure you want to reject ${vendor?.name}?`,
        confirmText: "Yes, Reject",
        danger: true,
      },

      block: {
        title: "Block Vendor?",
        description: `Are you sure you want to block ${vendor?.name}?`,
        confirmText: "Yes, Block",
        danger: true,
      },

      unblock: {
        title: "Unblock Vendor?",
        description: `Are you sure you want to unblock ${vendor?.name}?`,
        confirmText: "Yes, Unblock",
        danger: false,
      },
    };

    setModal({
      action,
      ...config[action],
    });
  };

  // ================= HANDLE VENDOR ACTION =================

  const handleAction = async () => {
    if (!modal?.action || !vendorId || actionLoading) {
      return;
    }

    const actionMap = {
      approve: approveVendor,
      reject: rejectVendor,
      block: blockVendor,
      unblock: unblockVendor,
    };

    const selectedAction = actionMap[modal.action];

    if (!selectedAction) {
      return;
    }

    setActionLoading(true);

    try {
      const result = await dispatch(
        selectedAction({ vendorId })
      ).unwrap();

      toast.success(
        result?.message || "Vendor updated successfully"
      );

      setModal(null);

      await dispatch(
        getVendorDetails({ vendorId })
      ).unwrap();
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Unable to update vendor"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ================= LOADING STATE =================

  if (loading && !vendor) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

        <p className="mt-4 text-sm font-medium text-gray-500">
          Loading vendor details...
        </p>
      </div>
    );
  }

  // ================= ERROR STATE =================

  if (error && !vendor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <AlertCircle size={42} className="text-red-500" />

        <h2 className="mt-4 text-xl font-bold text-gray-900">
          Unable to Load Vendor
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          {typeof error === "string"
            ? error
            : error?.message || "Vendor details could not be fetched."}
        </p>

        <button
          type="button"
          onClick={fetchVendor}
          disabled={loading || !vendorId}
          className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={17} />
          Try Again
        </button>

        <Link
          to="/admin/vendors"
          className="mt-4 cursor-pointer text-sm font-semibold text-indigo-600 hover:underline"
        >
          Back to Vendors
        </Link>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <AlertCircle size={40} className="text-gray-400" />
        <p className="mt-3 text-sm text-gray-500">
          Vendor information is not available.
        </p>

        <button
          type="button"
          onClick={fetchVendor}
          className="mt-4 cursor-pointer rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Retry
        </button>
      </div>
    );
  }

  // ================= DATE FORMAT =================

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "N/A";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // ================= UI =================

  return (
    <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 sm:p-6 lg:p-8">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/admin/vendors"
            className="mb-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Back to Vendors
          </Link>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Vendor Details
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View and manage vendor account information.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchVendor}
          disabled={loading}
          className="flex cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed sm:self-auto"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* PROFILE HERO */}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 sm:h-40" />

        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col justify-between gap-5 sm:-mt-14 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-indigo-50 shadow-md sm:h-28 sm:w-28">
                {vendor.businessLogo ? (
                  <img
                    src={vendor.businessLogo}
                    alt={vendor.businessName || "Vendor logo"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Store size={38} className="text-indigo-500" />
                )}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  {vendor.name || "Vendor"}
                </h2>

                <p className="mt-1 break-all text-sm text-gray-500">
                  {vendor.email || "Email not provided"}
                </p>

                <p className="mt-2 text-sm font-semibold text-indigo-600">
                  {vendor.businessName || "Business name not provided"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pb-1">
              <StatusBadge status={vendor.verificationStatus} />

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  vendor.isBlocked
                    ? "bg-red-50 text-red-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {vendor.isBlocked ? "Blocked Account" : "Active Account"}
              </span>
            </div>
          </div>

          {/* ACTION BUTTONS */}

          <div className="mt-7 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
            {!vendor.isBlocked && (
              <>
                {vendor.verificationStatus === "Pending" && (
                  <>
                    <button
                      type="button"
                      onClick={() => openActionModal("approve")}
                      className="flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <CheckCircle size={17} />
                      Approve Vendor
                    </button>

                    <button
                      type="button"
                      onClick={() => openActionModal("reject")}
                      className="flex cursor-pointer items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      <XCircle size={17} />
                      Reject Vendor
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => openActionModal("block")}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  <Ban size={17} />
                  Block Vendor
                </button>
              </>
            )}

            {vendor.isBlocked && (
              <button
                type="button"
                onClick={() => openActionModal("unblock")}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <ShieldCheck size={17} />
                Unblock Vendor
              </button>
            )}
          </div>
        </div>
      </div>

      {/* PERSONAL AND BUSINESS DETAILS */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* PERSONAL INFORMATION */}

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <User size={20} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Personal Information
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Vendor's personal account details
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <InfoItem
              icon={User}
              label="Full Name"
              value={vendor.name}
            />

            <InfoItem
              icon={Mail}
              label="Email Address"
              value={vendor.email}
            />

            <InfoItem
              icon={Phone}
              label="Mobile Number"
              value={vendor.mobile}
            />

            <InfoItem
              icon={User}
              label="Gender"
              value={vendor.gender}
            />

            <InfoItem
              icon={ShieldCheck}
              label="Account Role"
              value={vendor.role}
            />

            <InfoItem
              icon={CalendarDays}
              label="Registered On"
              value={formatDate(vendor.createdAt)}
            />
          </div>
        </div>

        {/* BUSINESS INFORMATION */}

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Building2 size={20} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Business Information
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Vendor's registered business details
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <InfoItem
              icon={BriefcaseBusiness}
              label="Business Name"
              value={vendor.businessName}
            />

            <InfoItem
              icon={Mail}
              label="Business Email"
              value={vendor.businessEmail}
            />

            <InfoItem
              icon={Phone}
              label="Business Mobile"
              value={vendor.businessMobile}
            />

            <InfoItem
              icon={Store}
              label="Business Status"
              value={vendor.verificationStatus}
            />
          </div>

          <div className="mt-6 rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-semibold text-gray-400">
              BUSINESS DESCRIPTION
            </p>

            <p className="mt-2 break-words text-sm leading-6 text-gray-700">
              {vendor.businessDescription ||
                "No business description provided."}
            </p>
          </div>
        </div>
      </div>

      {/* ADDRESS DETAILS */}

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <MapPin size={20} />
          </div>

          <div>
            <h3 className="font-bold text-gray-900">
              Address Information
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Personal and business registered addresses
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AddressCard
            title="Personal Address"
            address={vendor.address}
          />

          <AddressCard
            title="Business Address"
            address={vendor.businessAddress}
          />
        </div>
      </div>

      {/* ACCOUNT INFORMATION */}

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <h3 className="mb-5 font-bold text-gray-900">
          Account Information
        </h3>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem
            icon={ShieldCheck}
            label="Verification Status"
            value={vendor.verificationStatus}
          />

          <InfoItem
            icon={vendor.isBlocked ? Ban : CheckCircle}
            label="Account Status"
            value={vendor.isBlocked ? "Blocked" : "Active"}
          />

          <InfoItem
            icon={CalendarDays}
            label="Last Updated"
            value={formatDate(vendor.updatedAt)}
          />
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4">
          <p className="text-xs text-gray-400">Vendor ID</p>

          <p className="mt-1 break-all font-mono text-xs text-gray-600">
            {vendor._id}
          </p>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}

      <ConfirmModal
        open={Boolean(modal)}
        onClose={() => !actionLoading && setModal(null)}
        onConfirm={handleAction}
        title={modal?.title}
        description={modal?.description}
        confirmText={modal?.confirmText}
        danger={modal?.danger}
        loading={actionLoading}
      />
    </div>
  );
};

export default VendorDetails;
