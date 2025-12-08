import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    address: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("http://localhost:4000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Registration failed");
        return;
      }

      setSuccessMsg("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again.");
    }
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
            Hostel Complaint System – Register
          </h1>

          {errorMsg && (
            <p className="mb-3 text-sm text-red-600 text-center">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p className="mb-3 text-sm text-green-600 text-center">
              {successMsg}
            </p>
          )}

          <label className="block mb-1">Full Name</label>
          <input
            name="fullName"
            className="w-full border rounded-lg p-2 mb-4"
            value={form.fullName}
            onChange={handleChange}
            required
          />

          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border rounded-lg p-2 mb-4"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label className="block mb-1">Password</label>
          <input
            type="password"
            name="password"
            className="w-full border rounded-lg p-2 mb-4"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label className="block mb-1">Address</label>
          <input
            name="address"
            className="w-full border rounded-lg p-2 mb-6"
            value={form.address}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
