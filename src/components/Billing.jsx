export default function Billing() {
  const billingRecords = [
    { id: 1, date: "2026-01-01", amount: 150000, status: "Paid" },
    { id: 2, date: "2026-02-01", amount: 150000, status: "Pending" },
  ];

  return (
    <div className="bg-white p-6 rounded shadow mt-6">
      <h2 className="text-xl font-semibold mb-4">Billing</h2>
      {billingRecords.length === 0 ? (
        <p className="text-gray-500">No billing records yet.</p>
      ) : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="border-b p-2">Date</th>
              <th className="border-b p-2">Amount (NGN)</th>
              <th className="border-b p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {billingRecords.map(record => (
              <tr key={record.id}>
                <td className="border-b p-2">{record.date}</td>
                <td className="border-b p-2">{record.amount.toLocaleString()}</td>
                <td className={`border-b p-2 font-semibold ${record.status === "Paid" ? "text-green-600" : "text-yellow-600"}`}>
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
