
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getAllVendors,
  approveVendor,
  rejectVendor,
  blockVendor,
  unblockVendor,
} from "../../Redux/Slices/AdminSlice";
import {
  Search,
  RefreshCw,
  Store,
  Eye,
  CheckCircle,
  XCircle,
  Ban,
  ShieldCheck,
  Clock,
  Users,
  Building2,
  MapPin,
  Mail,
  Phone,
  AlertTriangle,
  X,
  ChevronRight,
  Filter,
} from "lucide-react";

const statusStyle = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
      statusStyle[status] || "bg-gray-100 text-gray-600 ring-gray-200"
    }`}
  >
    {status || "Unknown"}
  </span>
);

const ConfirmModal = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  loading,
  danger = false,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              danger ? "bg-red-50 text-red-600" : "bg-indigo-50 text-indigo-600"
            }`}
          >
            <AlertTriangle size={24} />
          </div>

          <button
            onClick={onClose}
            disabled={loading}
            className="cursor-pointer rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <h3 className="mt-5 text-xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          {description}
        </p>

        <div className="mt-7 flex gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 cursor-pointer rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>

          <button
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

const Vendors = () => {
  const dispatch = useDispatch();

  const response = useSelector(
    (state) => state.admin.data["admin/getAllVendors"]
  );

  const loading = useSelector(
    (state) => state.admin.loading["admin/getAllVendors"]
  );

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const vendors = response?.vendors || [];

  useEffect(() => {
    dispatch(getAllVendors());
  }, [dispatch]);

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const matchesSearch = [
        vendor.name,
        vendor.email,
        vendor.mobile,
        vendor.businessName,
        vendor.businessEmail,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(search.toLowerCase())
        );

      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Blocked"
          ? vendor.isBlocked
          : vendor.verificationStatus === activeFilter &&
            !vendor.isBlocked);

      return matchesSearch && matchesFilter;
    });
  }, [vendors, search, activeFilter]);

  const counts = {
    total: vendors.length,
    pending: vendors.filter(
      (vendor) => vendor.verificationStatus === "Pending"
    ).length,
    approved: vendors.filter(
      (vendor) => vendor.verificationStatus === "Approved"
    ).length,
    rejected: vendors.filter(
      (vendor) => vendor.verificationStatus === "Rejected"
    ).length,
    blocked: vendors.filter((vendor) => vendor.isBlocked).length,
  };

  const openActionModal = (vendor, action) => {
    const config = {
      approve: {
        title: "Approve Vendor?",
        description: `Are you sure you want to approve ${vendor.name}? This will change their verification status to Approved.`,
        confirmText: "Yes, Approve",
        danger: false,
      },
      reject: {
        title: "Reject Vendor?",
        description: `Are you sure you want to reject ${vendor.name}?`,
        confirmText: "Yes, Reject",
        danger: true,
      },
      block: {
        title: "Block Vendor?",
        description: `Are you sure you want to block ${vendor.name}?`,
        confirmText: "Yes, Block",
        danger: true,
      },
      unblock: {
        title: "Unblock Vendor?",
        description: `Are you sure you want to unblock ${vendor.name}?`,
        confirmText: "Yes, Unblock",
        danger: false,
      },
    };

    setModal({
      vendor,
      action,
      ...config[action],
    });
  };

  const handleAction = async () => {
    if (!modal?.vendor?._id) return;

    setActionLoading(true);

    const actionMap = {
      approve: approveVendor,
      reject: rejectVendor,
      block: blockVendor,
      unblock: unblockVendor,
    };

    try {
      const result = await dispatch(
        actionMap[modal.action](modal.vendor._id)
      ).unwrap();

      toast.success(result?.message || "Vendor updated successfully");

      setModal(null);
      await dispatch(getAllVendors()).unwrap();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Unable to update vendor"
      );
    } finally {
      setActionLoading(false);
    }
  };

  const filterOptions = [
    { label: "All", value: "All", count: counts.total },
    { label: "Pending", value: "Pending", count: counts.pending },
    { label: "Approved", value: "Approved", count: counts.approved },
    { label: "Rejected", value: "Rejected", count: counts.rejected },
    { label: "Blocked", value: "Blocked", count: counts.blocked },
  ];

  return (
    <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Management
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Vendors
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage vendor accounts, business information and verification.
          </p>
        </div>

        <button
          onClick={() => dispatch(getAllVendors())}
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

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        {[
          {
            title: "Total Vendors",
            value: counts.total,
            icon: Users,
            color: "bg-indigo-50 text-indigo-600",
          },
          {
            title: "Pending",
            value: counts.pending,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
          },
          {
            title: "Approved",
            value: counts.approved,
            icon: CheckCircle,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            title: "Rejected",
            value: counts.rejected,
            icon: XCircle,
            color: "bg-red-50 text-red-600",
          },
          {
            title: "Blocked",
            value: counts.blocked,
            icon: Ban,
            color: "bg-gray-100 text-gray-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-gray-500 sm:text-sm">
                  {item.title}
                </p>

                <div className={`rounded-xl p-2 ${item.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-gray-900">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, mobile or business..."
              className="w-full cursor-text rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={17} className="text-gray-400" />

            {filterOptions.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeFilter === filter.value
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vendor Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">
          <div>
            <h2 className="font-bold text-gray-900">
              All Vendors
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filteredVendors.length} vendor(s) found
            </p>
          </div>

          <Store className="text-indigo-500" size={22} />
        </div>

        {loading && vendors.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

            <p className="mt-4 text-sm text-gray-500">
              Loading vendors...
            </p>
          </div>
        ) : filteredVendors.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
            <Store size={40} className="text-gray-300" />

            <h3 className="mt-4 font-bold text-gray-800">
              No Vendors Found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[1000px] text-left">
                <thead className="bg-gray-50">
                  <tr>
                    {[
                      "Vendor",
                      "Business",
                      "Contact",
                      "Verification",
                      "Account",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredVendors.map((vendor) => (
                    <tr
                      key={vendor._id}
                      className="transition hover:bg-gray-50/80"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-indigo-50">
                            {vendor.businessLogo ? (
                              <img
                                src={vendor.businessLogo}
                                alt={vendor.businessName}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Store className="text-indigo-500" size={21} />
                            )}
                          </div>

                          <div>
                            <p className="font-semibold text-gray-900">
                              {vendor.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {vendor.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-gray-800">
                          {vendor.businessName || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {vendor.businessEmail || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-700">
                          {vendor.mobile || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {vendor.businessMobile || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={vendor.verificationStatus} />
                      </td>

                      <td className="px-5 py-4">
                        {vendor.isBlocked ? (
                          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                            Blocked
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            Active
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/vendors/${vendor._id}`}
                            title="View details"
                            className="cursor-pointer rounded-lg bg-indigo-50 p-2 text-indigo-600 transition hover:bg-indigo-100"
                          >
                            <Eye size={17} />
                          </Link>

                          {!vendor.isBlocked && (
                            <>
                              {vendor.verificationStatus === "Pending" && (
                                <>
                                  <button
                                    title="Approve vendor"
                                    onClick={() =>
                                      openActionModal(vendor, "approve")
                                    }
                                    className="cursor-pointer rounded-lg bg-emerald-50 p-2 text-emerald-600 transition hover:bg-emerald-100"
                                  >
                                    <CheckCircle size={17} />
                                  </button>

                                  <button
                                    title="Reject vendor"
                                    onClick={() =>
                                      openActionModal(vendor, "reject")
                                    }
                                    className="cursor-pointer rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                  >
                                    <XCircle size={17} />
                                  </button>
                                </>
                              )}

                              <button
                                title="Block vendor"
                                onClick={() =>
                                  openActionModal(vendor, "block")
                                }
                                className="cursor-pointer rounded-lg bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200"
                              >
                                <Ban size={17} />
                              </button>
                            </>
                          )}

                          {vendor.isBlocked && (
                            <button
                              title="Unblock vendor"
                              onClick={() =>
                                openActionModal(vendor, "unblock")
                              }
                              className="cursor-pointer rounded-lg bg-emerald-50 p-2 text-emerald-600 transition hover:bg-emerald-100"
                            >
                              <ShieldCheck size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="grid gap-4 p-4 lg:hidden">
              {filteredVendors.map((vendor) => (
                <div
                  key={vendor._id}
                  className="rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-indigo-50">
                      {vendor.businessLogo ? (
                        <img
                          src={vendor.businessLogo}
                          alt={vendor.businessName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Store className="text-indigo-500" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-bold text-gray-900">
                        {vendor.name}
                      </h3>

                      <p className="truncate text-xs text-gray-500">
                        {vendor.email}
                      </p>

                      <p className="mt-1 truncate text-sm font-medium text-indigo-600">
                        {vendor.businessName}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <StatusBadge status={vendor.verificationStatus} />

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        vendor.isBlocked
                          ? "bg-red-50 text-red-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {vendor.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                    <Link
                      to={`/admin/vendors/${vendor._id}`}
                      className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                    >
                      <Eye size={15} />
                      View Details
                    </Link>

                    {!vendor.isBlocked && (
                      <>
                        {vendor.verificationStatus === "Pending" && (
                          <>
                            <button
                              onClick={() =>
                                openActionModal(vendor, "approve")
                              }
                              className="cursor-pointer rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                            >
                              Approve
                            </button>

                            <button
                              onClick={() =>
                                openActionModal(vendor, "reject")
                              }
                              className="cursor-pointer rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => openActionModal(vendor, "block")}
                          className="cursor-pointer rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                        >
                          Block
                        </button>
                      </>
                    )}

                    {vendor.isBlocked && (
                      <button
                        onClick={() => openActionModal(vendor, "unblock")}
                        className="cursor-pointer rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        Unblock
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 pt-4 text-xs text-gray-500">
        <span>Vendor Management</span>
        <span>Total: {vendors.length} vendors</span>
      </div>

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

export default Vendors;
