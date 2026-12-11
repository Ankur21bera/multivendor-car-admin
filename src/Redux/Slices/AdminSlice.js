
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../axios";

// Common API error handler
const getErrorMessage = (error) => {
    return (
        error.response?.data?.message ||
        error.message ||
        "Something Went Wrong"
    );
};

// Common async thunk creator
const createAdminThunk = (type, method, url, options = {}) => {
    return createAsyncThunk(
        `admin/${type}`,
        async (payload = {}, { rejectWithValue }) => {
            try {
                const endpoint =
                    typeof url === "function" ? url(payload) : url;

                const config = {
                    params: options.params
                        ? options.params(payload)
                        : undefined
                };

                const data = options.data
                    ? options.data(payload)
                    : payload;

                let response;

                if (method === "get" || method === "delete") {
                    response = await API[method](endpoint, config);
                } else {
                    response = await API[method](
                        endpoint,
                        data,
                        options.config || {}
                    );
                }

                return response.data;
            } catch (error) {
                return rejectWithValue(getErrorMessage(error));
            }
        }
    );
};

// ================= ADMIN AUTH =================

// Generate Admin
export const generateAdmin = createAdminThunk(
    "generateAdmin",
    "post",
    "/generate"
);

// Admin Login
export const adminLogin = createAsyncThunk(
    "admin/adminLogin",
    async (credentials, { rejectWithValue }) => {
        try {
            const { data } = await API.post("/login", credentials);

            if (data.token) {
                localStorage.setItem("adminToken", data.token);
                localStorage.setItem(
                    "adminData",
                    JSON.stringify(data.admin)
                );
            }

            return data;
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Forgot Password
export const forgotAdminPassword = createAsyncThunk(
  "admin/forgotAdminPassword",
  async (email, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/forgot-password", {
        email: email
      });

      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Verify OTP
export const verifyAdminOtp = createAdminThunk(
    "verifyAdminOtp",
    "post",
    "/verify-otp"
);

// Resend OTP
export const resendAdminOtp = createAdminThunk(
    "resendAdminOtp",
    "post",
    "/resend-otp"
);

// Reset Password
export const resetAdminPassword = createAdminThunk(
    "resetAdminPassword",
    "post",
    "/reset-password"
);

// Admin Logout
export const logoutAdmin = createAsyncThunk(
    "admin/logoutAdmin",
    async () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminData");
        return true;
    }
);

// ================= ADMIN DASHBOARD =================

export const getAdminDashboard = createAdminThunk(
    "getAdminDashboard",
    "get",
    "/dashboard"
);

// ================= VENDOR MANAGEMENT =================

// View All Vendors + Status Filter
export const getAllVendors = createAdminThunk(
    "getAllVendors",
    "get",
    "/vendors",
    {
        params: (payload) => ({
            status: payload.status || undefined
        })
    }
);

// View Vendor Details
export const getVendorDetails = createAdminThunk(
    "getVendorDetails",
    "get",
    (payload) => `/vendor/${payload.vendorId}`
);

// Approve Vendor
export const approveVendor = createAdminThunk(
    "approveVendor",
    "put",
    (payload) => `/approve-vendor/${payload.vendorId}`,
    {
        data: () => ({})
    }
);

// Reject Vendor
export const rejectVendor = createAdminThunk(
    "rejectVendor",
    "put",
    (payload) => `/reject-vendor/${payload.vendorId}`,
    {
        data: () => ({})
    }
);

// Block Vendor
export const blockVendor = createAdminThunk(
    "blockVendor",
    "put",
    (payload) => `/block-vendor/${payload.vendorId}`,
    {
        data: () => ({})
    }
);

// Unblock Vendor
export const unblockVendor = createAdminThunk(
    "unblockVendor",
    "put",
    (payload) => `/unblock-vendor/${payload.vendorId}`,
    {
        data: () => ({})
    }
);

// ================= USER MANAGEMENT =================

// View All Users + Search + Pagination + Status
export const getAllUsers = createAdminThunk(
    "getAllUsers",
    "get",
    "/users",
    {
        params: (payload) => ({
            page: payload.page || 1,
            limit: payload.limit || 10,
            search: payload.search || undefined,
            status: payload.status || undefined
        })
    }
);

// View User Details
export const getUserDetails = createAdminThunk(
    "getUserDetails",
    "get",
    (payload) => `/user/${payload.userId}`
);

// Block User
export const blockUser = createAdminThunk(
    "blockUser",
    "put",
    (payload) => `/block-user/${payload.userId}`,
    {
        data: (payload) => ({
            reason: payload.reason || ""
        })
    }
);

// Unblock User
export const unblockUser = createAdminThunk(
    "unblockUser",
    "put",
    (payload) => `/unblock-user/${payload.userId}`,
    {
        data: () => ({})
    }
);

// User Booking History
export const getUserBookingHistory = createAdminThunk(
    "getUserBookingHistory",
    "get",
    (payload) => `/user-bookings/${payload.userId}`
);

// ================= CAR MANAGEMENT =================

// View All Cars + Search + Filters + Pagination
export const getAllCars = createAdminThunk(
    "getAllCars",
    "get",
    "/cars",
    {
        params: (payload) => ({
            page: payload.page || 1,
            limit: payload.limit || 10,
            search: payload.search || undefined,
            category: payload.category || undefined,
            fuel_type: payload.fuel_type || undefined,
            transmission: payload.transmission || undefined,
            availability: payload.availability || undefined,
            status: payload.status || undefined
        })
    }
);

// View Car Details
export const getAdminCarDetails = createAdminThunk(
    "getAdminCarDetails",
    "get",
    (payload) => `/car/${payload.carId}`
);

// Block Car
export const blockCar = createAdminThunk(
    "blockCar",
    "put",
    (payload) => `/block-car/${payload.carId}`,
    {
        data: (payload) => ({
            reason: payload.reason || ""
        })
    }
);

// Unblock Car
export const unblockCar = createAdminThunk(
    "unblockCar",
    "put",
    (payload) => `/unblock-car/${payload.carId}`,
    {
        data: () => ({})
    }
);

// ================= BOOKING MANAGEMENT =================

// View All Bookings + Search + Filters + Pagination
export const getAllBookings = createAdminThunk(
    "getAllBookings",
    "get",
    "/bookings",
    {
        params: (payload) => ({
            page: payload.page || 1,
            limit: payload.limit || 10,
            search: payload.search || undefined,
            status: payload.status || undefined,
            paymentStatus: payload.paymentStatus || undefined,
            paymentMethod: payload.paymentMethod || undefined
        })
    }
);

// Booking Statistics
export const getAdminBookingStats = createAdminThunk(
    "getAdminBookingStats",
    "get",
    "/booking-stats"
);

// Booking Details
export const getAdminBookingDetails = createAdminThunk(
    "getAdminBookingDetails",
    "get",
    (payload) => `/booking/${payload.bookingId}`
);

// Booking Payment Details
export const getAdminBookingPayment = createAdminThunk(
    "getAdminBookingPayment",
    "get",
    (payload) => `/booking-payment/${payload.bookingId}`
);

// ================= REVIEW MANAGEMENT =================

// View All Reviews + Search + Filters + Pagination
export const getAllAdminReviews = createAdminThunk(
  "getAllAdminReviews",
  "get",
  "/reviews",
  {
    params: (payload) => ({
      page: payload.page,
      limit: payload.limit,
      search: payload.search,
      rating: payload.rating,
      carId: payload.carId,
      vendorId: payload.vendorId
    })
  }
);
// View Review Details
export const getAdminReviewDetails = createAdminThunk(
    "getAdminReviewDetails",
    "get",
    (payload) => `/review/${payload.reviewId}`
);

// Delete Review
export const deleteAdminReview = createAdminThunk(
    "deleteAdminReview",
    "delete",
    (payload) => `/delete-review/${payload.reviewId}`
);

// ================= INITIAL STATE =================

const initialState = {
    admin: JSON.parse(localStorage.getItem("adminData") || "null"),
    token: localStorage.getItem("adminToken") || null,
    isAuthenticated: Boolean(localStorage.getItem("adminToken")),

    data: {},
    loading: {},
    errors: {},
    message: null
};

// All async actions
const adminThunks = [
    generateAdmin,
    adminLogin,
    forgotAdminPassword,
    verifyAdminOtp,
    resendAdminOtp,
    resetAdminPassword,

    getAdminDashboard,

    getAllVendors,
    getVendorDetails,
    approveVendor,
    rejectVendor,
    blockVendor,
    unblockVendor,

    getAllUsers,
    getUserDetails,
    blockUser,
    unblockUser,
    getUserBookingHistory,

    getAllCars,
    getAdminCarDetails,
    blockCar,
    unblockCar,

    getAllBookings,
    getAdminBookingStats,
    getAdminBookingDetails,
    getAdminBookingPayment,
     getAllAdminReviews,
    getAdminReviewDetails,
    deleteAdminReview
];

// ================= ADMIN SLICE =================

const adminSlice = createSlice({
    name: "admin",
    initialState,

    reducers: {
        clearAdminError: (state, action) => {
            if (action.payload) {
                delete state.errors[action.payload];
            } else {
                state.errors = {};
            }
        },

        clearAdminMessage: (state) => {
            state.message = null;
        },

        clearAdminData: (state, action) => {
            if (action.payload) {
                delete state.data[action.payload];
            } else {
                state.data = {};
            }
        },

        setAdminCredentials: (state, action) => {
            state.admin = action.payload.admin;
            state.token = action.payload.token;
            state.isAuthenticated = Boolean(action.payload.token);
        }
    },

    extraReducers: (builder) => {
        adminThunks.forEach((thunk) => {
            builder
                .addCase(thunk.pending, (state) => {
                    state.loading[thunk.typePrefix] = true;
                    state.errors[thunk.typePrefix] = null;
                })

                .addCase(thunk.fulfilled, (state, action) => {
                    state.loading[thunk.typePrefix] = false;
                    state.data[thunk.typePrefix] = action.payload;
                    state.message =
                        action.payload?.message || null;

                    if (thunk === adminLogin) {
                        state.admin = action.payload.admin;
                        state.token = action.payload.token;
                        state.isAuthenticated = Boolean(
                            action.payload.token
                        );
                    }

                    if (thunk === logoutAdmin) {
                        state.admin = null;
                        state.token = null;
                        state.isAuthenticated = false;
                        state.data = {};
                        state.errors = {};
                    }
                })

                .addCase(thunk.rejected, (state, action) => {
                    state.loading[thunk.typePrefix] = false;
                    state.errors[thunk.typePrefix] =
                        action.payload || action.error.message;
                });
        });
    }
});

export const {
    clearAdminError,
    clearAdminMessage,
    clearAdminData,
    setAdminCredentials
} = adminSlice.actions;

export default adminSlice.reducer;