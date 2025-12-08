import React, { useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar";

const DashboardPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [newComplaint, setNewComplaint] = useState({
    title: "",
    category: "",
    description: "",
  });

  const titleRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) titleRef.current.focus();
  }, []);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/complaint");
        const data = await res.json();
        if (Array.isArray(data)) {
          setComplaints(data);
        } else {
          setComplaints([]);
        }
      } catch (err) {
        console.error("Error fetching complaints:", err);
        setComplaints([]);
      }
    };
    fetchComplaints();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewComplaint((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComplaint.title || !newComplaint.category || !newComplaint.description) {
      alert("Please fill all fields.");
      return;
    }

    const body = {
      title: newComplaint.title,
      category: newComplaint.category,
      description: newComplaint.description,
    };

    try {
      const res = await fetch("http://localhost:5000/api/complaint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      const savedComplaint = {
        _id: data._id || Date.now().toString(),
        title: data.title || body.title,
        category: data.category || body.category,
        description: data.description || body.description,
        status: data.status || "Pending",
      };

      setComplaints((prev) => [savedComplaint, ...prev]);
      setNewComplaint({ title: "", category: "", description: "" });
    } catch (err) {
      console.error("Error creating complaint:", err);
      const localItem = {
        _id: Date.now().toString(),
        ...body,
        status: "Pending",
      };
      setComplaints((prev) => [localItem, ...prev]);
      setNewComplaint({ title: "", category: "", description: "" });
    }
  };

  const getStatusClasses = (status) => {
    if ((status || "").toLowerCase() === "resolved") {
      return "bg-emerald-100 text-emerald-700 border-emerald-300";
    }
    return "bg-amber-100 text-amber-700 border-amber-300";
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="pt-24 px-4 md:px-10 lg:px-20 max-w-6xl mx-auto pb-10">
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">
            Hostel Complaint Dashboard
          </h1>
          <p className="text-slate-600 mt-2">
            Raise and track complaints related to{" "}
            <span className="font-medium">Plumbing, Electrical,</span> and{" "}
            <span className="font-medium">Cleaning</span> issues in your hostel.
          </p>
        </header>

        {/* Two-column layout: form + list */}
        <section className="grid lg:grid-cols-[1.1fr,1.2fr] gap-8 items-start">
          {/* Complaint Form */}
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <h2 className="text-xl font-semibold mb-4 text-slate-900">
              Raise a New Complaint
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Title
                </label>
                <input
                  ref={titleRef}
                  type="text"
                  name="title"
                  value={newComplaint.title}
                  onChange={handleChange}
                  className="w-full border border-slate-300 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-300 rounded-lg p-2.5 text-sm outline-none"
                  placeholder="e.g., Leaking tap in Room 204"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Category
                </label>
                <select
                  name="category"
                  value={newComplaint.category}
                  onChange={handleChange}
                  className="w-full border border-slate-300 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-300 rounded-lg p-2.5 text-sm outline-none bg-white"
                >
                  <option value="">Select category</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Cleaning">Cleaning</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={newComplaint.description}
                  onChange={handleChange}
                  className="w-full border border-slate-300 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-300 rounded-lg p-2.5 text-sm outline-none"
                  rows="4"
                  placeholder="Describe the issue in detail..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg text-sm transition shadow-sm"
              >
                Submit Complaint
              </button>
            </form>
          </div>

          {/* Complaints List */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-slate-900">
              Your Complaints
            </h2>

            {complaints.length === 0 ? (
              <p className="text-slate-500 text-sm">
                No complaints yet. Use the form to raise your first complaint.
              </p>
            ) : (
              <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                {complaints.map((c) => (
                  <article
                    key={c._id || c.id}
                    className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex flex-col gap-2"
                  >
                    <header className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="text-base md:text-lg font-semibold text-slate-900">
                          {c.title || "Untitled Complaint"}
                        </h3>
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
                          getStatusClasses(c.status || "Pending")
                        }
                      >
                        {c.status || "Pending"}
                      </span>
                    </header>

                    <p className="text-sm text-slate-700">
                      {c.description || "No description provided."}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
