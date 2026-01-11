export default function Dashboard() {
  const stats = [
    { label: "Rent Accounts", value: 0 },
    { label: "Monthly Repayment", value: "₦0.00" },
    { label: "Marketplace Credit", value: "₦0.00" },
    { label: "Active Orders", value: 0 }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {stats.map((s) => (
        <div key={s.label} className="bg-white p-5 rounded shadow">
          <p className="text-gray-500 text-sm">{s.label}</p>
          <h2 className="text-2xl font-bold">{s.value}</h2>
        </div>
      ))}
    </div>
  );
}
