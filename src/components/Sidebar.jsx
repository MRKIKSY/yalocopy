import { useNavigate } from "react-router-dom";

const links = [
  { name: "Dashboard", path: "/" },
  { name: "Rent Finance", path: "/rent-finance" },
  { name: "Billing", path: "/billing" },
  { name: "My Orders", path: "/my-orders" },
  { name: "Account Settings", path: "/account-settings" },
  { name: "Support", path: "/support" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8 cursor-pointer" onClick={() => navigate("/")}>
        YALO
      </h2>
      <ul className="space-y-4">
        {links.map((link) => (
          <li
            key={link.name}
            className="hover:bg-gray-800 p-2 rounded cursor-pointer transition-colors"
            onClick={() => navigate(link.path)}
          >
            {link.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
