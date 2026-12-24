import { Routes, Route, Navigate } from "react-router";
import AuthProvider from "../Context/AuthProvider";
import ProtectedRoute from "./ProtectedRoute";
import LandingPage from "../Pages/Public/LandingPage";
import PatientDashboard from "../Pages/Patient/PatientDashboard";
import DoctorDirectory from "../Pages/Patient/DoctorDirectory";
import LoginPage from "../Pages/Auth/LoginPage";
import RegisterPage from "../Pages/Auth/RegisterPage";
import VerifyOtpPage from "../Pages/Auth/VerifyOtpPage";
import ForgotPasswordPage from "../Pages/Auth/ForgotPasswordPage";
import ResetPasswordPage from "../Pages/Auth/ResetPasswordPage";
import SessionExpiredPage from "../Pages/Auth/SessionExpiredPage";
import DoctorLayout from "../Components/Doctor/DoctorLayout";
import DoctorDashboardPage from "../Pages/Doctor/DoctorDashboardPage";
import VerificationPage from "../Pages/Doctor/VerificationPage";
import DoctorProfile from "../Pages/Patient/DoctorProfile";
import VisitAddress from "../Pages/Patient/VisitAddress";
import DocumentUpdatePage from "../Pages/Doctor/DocumentUpdatePage";
import BookingReview from "../Pages/Patient/BookingReview";
import ElectronicPayment from "../Pages/Patient/ElectronicPayment";
import PaymentSuccess from "../Pages/Patient/PaymentSuccess";
import PaymentFailure from "../Pages/Patient/PaymentFailure";
import BookingsPayments from "../Pages/Patient/BookingsPayments";
import DoctorRequestsPage from "../Pages/Doctor/DoctorRequestsPage";
import DoctorVisitDetailsPage from "../Pages/Doctor/DoctorVisitDetailsPage";
import DoctorReportWritePage from "../Pages/Doctor/DoctorReportWritePage";
import DoctorReportReviewPage from "../Pages/Doctor/DoctorReportReviewPage";
import DoctorReportDonePage from "../Pages/Doctor/DoctorReportDonePage";
import DoctorReportsPage from "../Pages/Doctor/DoctorReportsPage";
import DoctorReportDetailsPage from "../Pages/Doctor/DoctorReportDetailsPage";
import DoctorAvailabilityPage from "../Pages/Doctor/DoctorAvailabilityPage";
import DoctorWalletPage from "../Pages/Doctor/DoctorWalletPage";
import DoctorWalletTransferPage from "../Pages/Doctor/DoctorWalletTransferPage";
import AwaitingDoctorAcceptance from "../Pages/Patient/AwaitingDoctorAcceptance";
import ComingSoonPage from "../Pages/Patient/ComingSoonPage";
import NotFoundPage from "../Pages/NotFoundPage";

function AppRoutes() {
  return (
    <AuthProvider>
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
          <Route path="/patient/payment-success" element={<PaymentSuccess />} />
          <Route path="/patient/payment-failure" element={<PaymentFailure />} />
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

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default AppRoutes;
