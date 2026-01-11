import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";
import RentFinanceForm from "../components/RentFinanceForm";

export default function DashboardPage() {
  return (
    <div className="flex-1">
      <Navbar />
      <div className="p-6 space-y-6">
        <Dashboard />
        <RentFinanceForm />
      </div>
    </div>
  );
}
