import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";
import RentFinanceForm from "../components/RentFinanceForm";
import Billing from "../components/Billing";
import Orders from "../components/Orders";
import AccountSettings from "../components/AccountSettings";
import Support from "../components/Support";

export default function DashboardPage() {
  return (
    <div className="flex-1">
      <Navbar />
      <div className="p-6 space-y-6">
        {/* Main dashboard overview */}
        <Dashboard />

        {/* Quick finance application */}
        <RentFinanceForm />

        {/* Billing summary */}
        <Billing />

        {/* Orders overview */}
        <Orders />

        {/* Account settings quick form */}
        <AccountSettings />

        {/* Support contact card */}
        <Support />
      </div>
    </div>
  );
}
