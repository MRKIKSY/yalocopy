
import { useState } from "react";
import API from "../api";

export default function Signup() {
  const [form, setForm] = useState({});

  const signup = async () => {
    await API.post("/auth/signup", form);
    window.location.href = "/login";
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="font-bold mb-4">Create Account</h2>
        <input className="input" placeholder="Full Name" onChange={e => setForm({ ...form, fullName: e.target.value })} />
        <input className="input mt-2" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="input mt-2" type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
        <button onClick={signup} className="bg-green-600 text-white w-full py-2 mt-4 rounded">
          Sign Up
        </button>
      </div>
    </div>
  );
}
