import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router";
import { Box, CircularProgress } from "@mui/material";
import AuthProvider from "../Context/AuthProvider";
import ProtectedRoute from "./ProtectedRoute";
import DoctorLayout from "../Components/Doctor/DoctorLayout";
import AdminLayout from "../Components/Admin/AdminLayout";

// Route pages are code-split and loaded on demand.
const LandingPage = lazy(() => import("../Pages/Public/LandingPage"));
const LoginPage = lazy(() => import("../Pages/Auth/LoginPage"));
const RegisterPage = lazy(() => import("../Pages/Auth/RegisterPage"));
const VerifyOtpPage = lazy(() => import("../Pages/Auth/VerifyOtpPage"));
const ForgotPasswordPage = lazy(
  () => import("../Pages/Auth/ForgotPasswordPage"),
);
const ResetPasswordPage = lazy(() => import("../Pages/Auth/ResetPasswordPage"));
const SessionExpiredPage = lazy(
  () => import("../Pages/Auth/SessionExpiredPage"),
);
const PatientDashboard = lazy(
  () => import("../Pages/Patient/PatientDashboard"),
);
const DoctorDirectory = lazy(() => import("../Pages/Patient/DoctorDirectory"));
const DoctorProfile = lazy(() => import("../Pages/Patient/DoctorProfile"));
const VisitAddress = lazy(() => import("../Pages/Patient/VisitAddress"));
const BookingReview = lazy(() => import("../Pages/Patient/BookingReview"));
const ElectronicPayment = lazy(
  () => import("../Pages/Patient/ElectronicPayment"),
);
const PaymentSuccess = lazy(() => import("../Pages/Patient/PaymentSuccess"));
const PaymentFailure = lazy(() => import("../Pages/Patient/PaymentFailure"));
const BookingsPayments = lazy(
  () => import("../Pages/Patient/BookingsPayments"),
);
const AwaitingDoctorAcceptance = lazy(
  () => import("../Pages/Patient/AwaitingDoctorAcceptance"),
);
const ComingSoonPage = lazy(() => import("../Pages/Patient/ComingSoonPage"));
const DoctorDashboardPage = lazy(
  () => import("../Pages/Doctor/DoctorDashboardPage"),
);
const DoctorRequestsPage = lazy(
  () => import("../Pages/Doctor/DoctorRequestsPage"),
);
const DoctorVisitDetailsPage = lazy(
  () => import("../Pages/Doctor/DoctorVisitDetailsPage"),
);
const DoctorReportWritePage = lazy(
  () => import("../Pages/Doctor/DoctorReportWritePage"),
);
const DoctorReportReviewPage = lazy(
  () => import("../Pages/Doctor/DoctorReportReviewPage"),
);
const DoctorReportDonePage = lazy(
  () => import("../Pages/Doctor/DoctorReportDonePage"),
);
const DoctorReportsPage = lazy(
  () => import("../Pages/Doctor/DoctorReportsPage"),
);
const DoctorReportDetailsPage = lazy(
  () => import("../Pages/Doctor/DoctorReportDetailsPage"),
);
const DoctorAvailabilityPage = lazy(
  () => import("../Pages/Doctor/DoctorAvailabilityPage"),
);
const DoctorWalletPage = lazy(() => import("../Pages/Doctor/DoctorWalletPage"));
const DoctorWalletTransferPage = lazy(
  () => import("../Pages/Doctor/DoctorWalletTransferPage"),
);
const VerificationPage = lazy(() => import("../Pages/Doctor/VerificationPage"));
const DocumentUpdatePage = lazy(
  () => import("../Pages/Doctor/DocumentUpdatePage"),
);
const AdminStatsPage = lazy(() => import("../Pages/Admin/AdminStatsPage"));
const NotFoundPage = lazy(() => import("../Pages/NotFoundPage"));

// Centered spinner shown while a route chunk loads.
const RouteFallback = (
  <Box
    role="status"
    aria-label="جارٍ التحميل"
    sx={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <CircularProgress />
  </Box>
);

function AppRoutes() {
  return (
    <AuthProvider>
      <Suspense fallback={RouteFallback}>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Authentication Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<VerifyOtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/session-expired" element={<SessionExpiredPage />} />

          {/* Patient pages: patients only */}
          <Route element={<ProtectedRoute allowedRoles={["patient"]} />}>
            <Route path="/patient/dashboard" element={<PatientDashboard />} />
            <Route path="/patient/doctors" element={<DoctorDirectory />} />
            <Route
              path="/patient/doctors/:doctorId"
              element={<DoctorProfile />}
            />
            <Route path="/patient/visit-address" element={<VisitAddress />} />
            <Route path="/patient/booking-review" element={<BookingReview />} />
            <Route path="/patient/payment" element={<ElectronicPayment />} />
            <Route
              path="/patient/payment-success"
              element={<PaymentSuccess />}
            />
            <Route
              path="/patient/payment-failure"
              element={<PaymentFailure />}
            />
            <Route
              path="/patient/bookings-payments"
              element={<BookingsPayments />}
            />
            <Route
              path="/patient/awaiting-doctor"
              element={<AwaitingDoctorAcceptance />}
            />
            <Route
              path="/patient/messages"
              element={<ComingSoonPage title="الرسائل" />}
            />
            <Route
              path="/patient/emergency"
              element={<ComingSoonPage title="الطوارئ" />}
            />
          </Route>

          {/* Doctor portal: doctors only */}
          <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
            <Route path="/doctor" element={<DoctorLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DoctorDashboardPage />} />
              <Route path="requests" element={<DoctorRequestsPage />} />
              <Route path="requests/:id" element={<DoctorVisitDetailsPage />} />
              <Route
                path="requests/:id/report"
                element={<DoctorReportWritePage />}
              />
              <Route
                path="requests/:id/report/review"
                element={<DoctorReportReviewPage />}
              />
              <Route
                path="requests/:id/report/done"
                element={<DoctorReportDonePage />}
              />
              <Route path="reports" element={<DoctorReportsPage />} />
              <Route
                path="reports/:reportId"
                element={<DoctorReportDetailsPage />}
              />
              <Route path="wallet" element={<DoctorWalletPage />} />
              <Route
                path="wallet/transfer"
                element={<DoctorWalletTransferPage />}
              />
              <Route path="availability" element={<DoctorAvailabilityPage />} />
              <Route path="verification" element={<VerificationPage />} />
              <Route
                path="verification/update"
                element={<DocumentUpdatePage />}
              />
            </Route>
          </Route>

          {/* Admin portal: admins only */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminStatsPage />} />
              <Route
                path="doctors"
                element={
                  <ComingSoonPage
                    title="الأطباء والحسابات"
                    embedded
                    backTo="/admin/dashboard"
                  />
                }
              />
              <Route
                path="orders"
                element={
                  <ComingSoonPage
                    title="مراقبة الطلبات"
                    embedded
                    backTo="/admin/dashboard"
                  />
                }
              />
              <Route
                path="complaints"
                element={
                  <ComingSoonPage
                    title="الشكاوى والتقييمات"
                    embedded
                    backTo="/admin/dashboard"
                  />
                }
              />
              <Route
                path="pricing"
                element={
                  <ComingSoonPage
                    title="الأسعار والمدفوعات"
                    embedded
                    backTo="/admin/dashboard"
                  />
                }
              />
              <Route
                path="help"
                element={
                  <ComingSoonPage
                    title="مركز المساعدة"
                    embedded
                    backTo="/admin/dashboard"
                  />
                }
              />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default AppRoutes;
