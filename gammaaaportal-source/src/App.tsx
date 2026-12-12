import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import * as React from "react";
import { PortalProvider } from "@/store/portal";
import { ToastProvider } from "@/components/ui/toaster";
import { PrototypeNav } from "@/components/layout/PrototypeNav";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import PendingApproval from "@/pages/PendingApproval";
import MemberDashboard from "@/pages/MemberDashboard";
import Profile from "@/pages/Profile";
import DigitalId from "@/pages/DigitalId";
import MemberDues from "@/pages/MemberDues";
import AdminDashboard from "@/pages/AdminDashboard";
import MembershipApproval from "@/pages/MembershipApproval";
import DuesManagement from "@/pages/DuesManagement";

function ScrollTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <PortalProvider>
      <ToastProvider>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollTop />
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/pending" element={<PendingApproval />} />
            <Route path="/dashboard" element={<MemberDashboard />} />
            <Route path="/member" element={<MemberDashboard force="general" />} />
            <Route path="/migs" element={<MemberDashboard force="migs" />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/digital-id" element={<DigitalId />} />
            <Route path="/dues" element={<MemberDues />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/approvals" element={<MembershipApproval />} />
            <Route path="/admin/dues" element={<DuesManagement />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          <PrototypeNav />
        </HashRouter>
      </ToastProvider>
    </PortalProvider>
  );
}
