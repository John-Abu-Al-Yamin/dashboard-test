import { createBrowserRouter, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "@/pages/auth/AuthLayout";
import Overview from "@/pages/Overview";
import Accounts from "@/pages/Accounts";
import Settings from "@/pages/Settings";
import { LoginForm } from "@/pages/auth/LoginForm";
import { ForgotPasswordForm } from "@/pages/auth/ForgotPassword";
import { OtpVerificationForm } from "@/pages/auth/OtpVerification";
import { ResetPasswordForm } from "@/pages/auth/ResetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: "login", element: <LoginForm /> },
      { path: "forgot-password", element: <ForgotPasswordForm /> },
      { path: "otp-verification", element: <OtpVerificationForm /> },
      { path: "reset-password", element: <ResetPasswordForm /> },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard/overview" replace /> },
      { path: "overview", element: <Overview /> },
      { path: "accounts", element: <Accounts /> },
      { path: "settings", element: <Settings /> },
    ],
  },
]);

export default router;
