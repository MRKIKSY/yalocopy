// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import DashboardPage from "./Pages/DashboardPage";

// const PrivateRoute = ({ children }) =>
//   localStorage.getItem("token") ? children : <Navigate to="/login" />;

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route
//           path="/"
//           element={
//             <PrivateRoute>
//               <DashboardPage />
//             </PrivateRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import DashboardPage from "./Pages/DashboardPage";
import RentFinanceForm from "./components/RentFinanceForm";

// Placeholder pages
const BillingPage = () => <div className="p-6">Billing Page</div>;
const OrdersPage = () => <div className="p-6">My Orders</div>;
const AccountSettingsPage = () => <div className="p-6">Account Settings</div>;
const SupportPage = () => <div className="p-6">Support</div>;

// Layout with Sidebar
import Sidebar from "./components/Sidebar";
function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <Outlet /> {/* renders the nested route */}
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

        {/* Protected routes with layout */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          {/* Nested routes */}
          <Route index element={<DashboardPage />} /> {/* default "/" */}
          <Route path="rent-finance" element={<RentFinanceForm />} />
          <Route path="billing" element={<BillingPage />} />
          <Route path="my-orders" element={<OrdersPage />} />
          <Route path="account-settings" element={<AccountSettingsPage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>

        {/* Catch all unmatched routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
