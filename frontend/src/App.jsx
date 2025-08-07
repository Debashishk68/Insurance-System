import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth Routes
import Signup from "./routes/auth/Register";
import Login from "./routes/auth/Login";
import InsurancePlans from "./routes/public/InsurancePlans";
import Dashboard from "./routes/private/Dashboard";
import AdminDashboard from "./routes/private/AdminDashboard";
import AdminUsers from "./routes/private/AdminUsers";
import AdminPolicies from "./routes/private/AdminPolicies";
import AdminClaim from "./routes/private/AdminClaim";
import ClaimDetails from "./routes/private/AdminClaimDetails";
import AddPolicy from "./routes/private/AdminAddPolicy";
import EditPolicy from "./routes/private/AdminEditPolicy";
import PolicyDetails from "./routes/private/PolicyDetailsPage";
import AddClaim from "./routes/private/AddClaim";
import MyClaims from "./routes/private/MyClaims";
import NotFound from "./routes/public/NotFound";
import Logout from "./routes/auth/Logout";
import AddPolicyRequest from "./routes/private/AddInsurance";
import AdminRequestedPolicies from "./routes/private/AdminReqPolicies";
// import AllInsurancesPage from "./routes/private/AllInsurses";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<InsurancePlans />} />

        {/* Auth Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/customers" element={<AdminUsers />} />
        <Route path="/admin/policies" element={<AdminPolicies />} />
        <Route path="/admin/claims" element={<AdminClaim />} />
        <Route path="/admin/claims/:id" element={<ClaimDetails />} />
        <Route path="/admin/add-policy" element={<AddPolicy />} />
        <Route path="/admin/policy/:id" element={<EditPolicy />} />
        
        <Route path="/admin/requested-policies" element={<AdminRequestedPolicies />} />

        {/* Student / User Routes */}
        <Route path="/insurance-plans" element={<InsurancePlans />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/policy-details" element={<PolicyDetails />} />
        <Route path="/add-claim" element={<AddClaim />} />
        <Route path="/my-claims" element={<MyClaims />} />
        <Route path="/add/insurance" element={<AddPolicyRequest />} />

        {/* Fallback for unknown routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
