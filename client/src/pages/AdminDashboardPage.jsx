import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

const AdminDashboardPage = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/complaint");
        const data = await res.json();
        if (Array.isArray(data)) {
          setComplaints(data);
        }
      } catch (err) {
        console.error("Error fetching complaints (admin):", err);
      }
    };
    fetchComplaints();
  }, []);

  const markResolved = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/complaint/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "Resolved" }),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        console.warn("Failed to update status:", data);
      }

      // Update UI locally
      setComplaints((prev) =>
        prev.map((c) =>
          (c._id || c.id) === id ? { ...c, status: "Resolved" } : c
        )
      );
    } catch (err) {
      console.error("Error marking resolved:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="pt-24 px-4 md:px-10 lg:px-20 max-w-6xl mx-auto pb-10">
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">
            Admin Panel – All Complaints
          </h1>
          <p className="text-slate-600 mt-2">
            As an admin, you can review and update the status of all hostel complaints.
          </p>
        </header>

        {complaints.length === 0 ? (
          <p className="text-slate-500 text-sm">No complaints available.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {complaints.map((c) => (
              <article
                key={c._id || c.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex flex-col gap-2"
              >
                <header className="flex justify-between items-start gap-3">
                  <div>
                    <h2 className="text-base md:text-lg font-semibold text-slate-900">
                      {c.title || "Untitled Complaint"}
                    </h2>
                    <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                      Category:{" "}
                      <span className="font-medium">
                        {c.category || "General"}
                      </span>
                    </p>
                  </div>
                  <span
                    className={
                      "inline-flex items-center px-3 py-1 rounded-full border text-xs font-medium " +
                      ((c.status || "").toLowerCase() === "resolved"
                        ? "bg-emerald-100 text-emerald-700 border-emerald-300"
                        : "bg-amber-100 text-amber-700 border-amber-300")
                    }
                  >
                    {c.status || "Pending"}
                  </span>
                </header>

                <p className="text-sm text-slate-700">
                  {c.description || "No description provided."}
                </p>

                <button
                  onClick={() => markResolved(c._id || c.id)}
                  disabled={(c.status || "").toLowerCase() === "resolved"}
                  className="mt-3 self-start bg-emerald-600 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white px-4 py-1.5 rounded-lg text-xs md:text-sm hover:bg-emerald-700 transition"
                >
                  Mark as Resolved
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboardPage;
