import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Try calling backend (demo-safe)
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        // ignore parse error
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }
    } catch (err) {
      console.error("Login request error (demo):", err);
    }

    // Decide role on frontend (simple rule)
    const isAdmin = email.toLowerCase() === "admin@hostel.com";

    const userData = {
      email,
      fullName: isAdmin ? "Hostel Admin" : "Student User",
      role: isAdmin ? "admin" : "student",
    };

    // Save in context + localStorage
    login(userData);

    // Redirect based on role
    navigate(isAdmin ? "/admin" : "/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950">
      <Navbar />
      <div className="flex justify-center items-center pt-24 px-4 pb-10">
        <form
          className="bg-white/95 backdrop-blur shadow-xl border border-slate-200 rounded-2xl p-8 w-full max-w-md"
          onSubmit={handleSubmit}
        >
          <h1 className="text-2xl font-semibold mb-4 text-center">
            Hostel Complaint System – Login
          </h1>

          <p className="text-xs text-slate-500 mb-4 text-center">
            Login as student or use <span className="font-semibold">admin@hostel.com</span> as email to act as admin (demo).
          </p>

          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full border rounded-lg p-2 mb-4 text-sm border-slate-300 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-300 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="block mb-1 text-sm font-medium">Password</label>
          <input
            type="password"
            className="w-full border rounded-lg p-2 mb-6 text-sm border-slate-300 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-300 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
