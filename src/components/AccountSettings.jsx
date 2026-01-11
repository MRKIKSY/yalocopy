import { useState } from "react";

export default function AccountSettings() {
  const [form, setForm] = useState({ fullName: "", address: "" });

  const saveSettings = () => {
    alert(`Settings saved!\nFull Name: ${form.fullName}\nAddress: ${form.address}`);
  };

  return (
    <div className="bg-white p-6 rounded shadow mt-6 space-y-4">
      <h2 className="text-xl font-semibold mb-2">Account Settings</h2>

      <div className="flex flex-col space-y-3">
        <input
          className="input px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Full Name"
          value={form.fullName}
          onChange={e => setForm({ ...form, fullName: e.target.value })}
        />

        <input
          className="input px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Address"
          value={form.address}
          onChange={e => setForm({ ...form, address: e.target.value })}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={saveSettings}
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}
