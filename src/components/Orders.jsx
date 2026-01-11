export default function Orders() {
  const orders = [
    { id: 101, item: "Apartment Rent Assistance", date: "2026-01-05", status: "Processing" },
    { id: 102, item: "Utility Payment", date: "2026-01-08", status: "Completed" },
  ];

  return (
    <div className="bg-white p-6 rounded shadow mt-6">
      <h2 className="text-xl font-semibold mb-4">My Orders</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">No active orders.</p>
      ) : (
        <ul className="space-y-3">
          {orders.map(order => (
            <li key={order.id} className="flex justify-between items-center p-3 border rounded hover:bg-gray-50 transition">
              <div>
                <p className="font-semibold">{order.item}</p>
                <p className="text-gray-500 text-sm">Ordered on: {order.date}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${order.status === "Completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                {order.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
