import React from "react";
import Navbar from "../components/Navbar";

const LandingPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 -z-20" />

      {/* Optional background image (if file exists) */}
      <div className="absolute inset-0 opacity-30 bg-[url('/bakcground----.jpg')] bg-cover bg-center mix-blend-soft-light -z-10" />

      {/* Navbar */}
      <header>
        <Navbar />
      </header>

      {/* Hero Section */}
      <main className="relative z-10">
        <section className="flex items-center justify-center min-h-[calc(100vh-80px)] px-6 md:px-20">
          <div className="max-w-3xl text-white">
            <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-indigo-300 mb-3">
              MERN Stack Project
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-md">
              Hostel Complaint
              <br />
              <span className="inline-block mt-1 bg-gradient-to-r from-indigo-400 to-sky-300 bg-clip-text text-transparent">
                Management System
              </span>
            </h1>

            <p className="text-base md:text-lg mt-6 text-slate-200/90">
              A simple platform for hostel students to report{" "}
              <span className="font-semibold">plumbing, electrical,</span> and{" "}
              <span className="font-semibold">cleaning</span> issues and track
              them until resolved by the admin.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/login"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-600 text-sm md:text-base font-medium shadow-lg shadow-indigo-500/30 transition"
              >
                Login as Student
              </a>
              <a
                href="/admin"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-slate-400/60 text-sm md:text-base font-medium text-slate-100 hover:bg-slate-800/60 transition"
              >
                Go to Admin Panel
              </a>
            </div>

            {/* Small stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-xs md:text-sm text-slate-300/80">
              <div>
                <p className="text-xl md:text-2xl font-bold text-indigo-300">
                  3+
                </p>
                <p>Issue Categories</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-sky-300">
                  Real-time
                </p>
                <p>Status Tracking</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-emerald-300">
                  MERN
                </p>
                <p>Full Stack</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
