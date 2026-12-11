import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from './Pages/Admin/Auth/AdminLogin';
import ForgotPassword from './Pages/Admin/Auth/ForgotPassword';
import VerifyOtp from './Pages/Admin/Auth/VerifyOtp';
import ResetPassword from './Pages/Admin/Auth/ResetPassword';
import ProtectedAdminRoute from './Components/Common/ProtectedAdminRoute';
import AdminLayout from './Components/Admin/AdminLayout';
import Dashboard from './Pages/Dashboard/Dashboard';
import Vendors from './Pages/Vendor/Vendors';
import VendorDetails from './Pages/Vendor/VendorDetails';
import Users from './Pages/Users/Users';
import UserDetails from './Pages/Users/UserDetails';
import UserBookings from './Pages/Users/UserBookings';
import Cars from './Pages/Cars/Cars';
import Cardetails from './Pages/Cars/Cardetails';
import Bookings from './Pages/Bookings/Bookings';
import BookingDetail from './Pages/Bookings/BookingDetail';
import BookingPayment from './Pages/Bookings/BookingPayment';
import ReviewDetails from './Pages/Reviews/ReviewDetails';
import Reviews from './Pages/Reviews/Reviews';
import PageNotFound from './Components/Common/PageNotFound';
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <>
     <Toaster position="top-right" toastOptions={{duration: 3000,style: {borderRadius: "12px",background: "#172033",color: "#fff",fontSize: "14px"}}}
    />
     <BrowserRouter>
            <Routes>
                <Route path="/admin/login" element={<AdminLogin/>} />
                <Route
                    path="/admin/forgot-password"
                    element={<ForgotPassword/>}
                />
                <Route
                    path="/admin/verify-otp"
                    element={<VerifyOtp/>}
                />

                <Route
                    path="/admin/reset-password"
                    element={<ResetPassword/>}
                />
                <Route
                    path="/admin"
                    element={
                        <ProtectedAdminRoute>
                            <AdminLayout />
                        </ProtectedAdminRoute>
                    }
                >
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    {/* Dashboard */}

                    <Route path="dashboard" element={<Dashboard />} />

                    {/* Vendors */}

                    <Route path="vendors" element={<Vendors />} />
                    <Route
                        path="vendors/:vendorId"
                        element={<VendorDetails />}
                    />
                    {/* Users */}
                    <Route path="users" element={<Users />} />
                    <Route
                        path="users/:userId"
                        element={<UserDetails />}
                    />
                    <Route
                        path="users/:userId/bookings"
                        element={<UserBookings />}
                    />
                    <Route path="cars" element={<Cars />} />
                    <Route
                        path="cars/:carId"
                        element={<Cardetails />}
                    />

                    {/* Bookings */}

                    <Route path="bookings" element={<Bookings />} />
                    <Route
                        path="bookings/:bookingId"
                        element={<BookingDetail />}
                    />
                    <Route
                        path="bookings/:bookingId/payment"
                        element={<BookingPayment />}
                    />

                    {/* Reviews */}

                    <Route path="reviews" element={<Reviews />} />
                    <Route
                        path="reviews/:reviewId"
                        element={<ReviewDetails />}
                    />
                </Route>

                {/* Default Routes */}

                <Route
                    path="/"
                    element={<Navigate to="/admin/login" replace />}
                />

                <Route path="*" element={<PageNotFound />} />

            </Routes>
        </BrowserRouter>
        </>
  )
}

export default App