import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import DashboardPage from "./Pages/DashboardPage";

import Sidebar from "./components/Sidebar";
import RentFinanceForm from "./components/RentFinanceForm";
import Billing from "./components/Billing";
import Orders from "./components/Orders";
import AccountSettings from "./components/AccountSettings";
import Support from "./components/Support";

// Layout with Sidebar
function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <Outlet /> {/* nested routes render here */}
      </div>
    </div>
  );
}

// Private route wrapper
const PrivateRoute = ({ children }) =>
  localStorage.getItem("token") ? children : <Navigate to="/login" />;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<DashboardPage />} /> {/* default "/" */}
          <Route path="rent-finance" element={<RentFinanceForm />} />
          <Route path="billing" element={<Billing />} />
          <Route path="my-orders" element={<Orders />} />
          <Route path="account-settings" element={<AccountSettings />} />
          <Route path="support" element={<Support />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
