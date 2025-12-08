// server/controllers/complaintController.js

// 🔴 DEMO-ONLY CONTROLLERS – no real DB, just fake in-memory style responses
// This avoids MongoDB timeouts during your presentation, while still showing proper REST APIs.

// Create a new complaint (demo)
export const createComplaint = async (req, res) => {
  try {
    const { title, category, description } = req.body;

    if (!title || !category || !description) {
      return res
        .status(400)
        .json({ success: false, message: "Missing complaint fields" });
    }

    // A fake complaint object (as if saved in DB)
    const newComplaint = {
      _id: Date.now().toString(),
      title,
      category,
      description,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    // For demo, just return this object
    return res.status(201).json(newComplaint);
  } catch (err) {
    console.error("Error in createComplaint (demo):", err.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error while submitting complaint." });
  }
};

// Get all complaints (demo list)
export const getComplaints = async (req, res) => {
  try {
    const demoComplaints = [
      {
        _id: "1",
        title: "Leaking tap in Room 204",
        category: "Plumbing",
        description: "Water dripping continuously from tap.",
        status: "Pending",
      },
      {
        _id: "2",
        title: "Fan not working in Room 310",
        category: "Electrical",
        description: "Ceiling fan not starting even after switching on.",
        status: "Resolved",
      },
      {
        _id: "3",
        title: "Room not cleaned",
        category: "Cleaning",
        description: "Dust and litter in the corridor.",
        status: "Pending",
      },
    ];

    // IMPORTANT: return an ARRAY, because your frontend expects Array.isArray(data)
    return res.json(demoComplaints);
  } catch (err) {
    console.error("Error in getComplaints (demo):", err.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error while fetching complaints." });
  }
};

// Update complaint status (demo)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res
        .status(400)
        .json({ success: false, message: "Missing status field" });
    }

    // In real app, you'd update in DB here.
    // For demo, just pretend it's updated.
    return res.json({
      success: true,
      complaintId: id,
      status,
      message: "Complaint status updated (demo)",
    });
  } catch (err) {
    console.error("Error in updateComplaintStatus (demo):", err.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error while updating complaint." });
  }
};

// Delete complaint (demo)
export const deleteComplaint = async (req, res) => {
  try{
    const { id } = req.params;

    // In real app, you'd delete from DB here.
    return res.json({
      success: true,
      complaintId: id,
      message: "Complaint deleted (demo)",
    });
  } catch (err) {
    console.error("Error in deleteComplaint (demo):", err.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error while deleting complaint." });
  }
};


/*
  🔵 REAL VERSION (for actual DB use – you can keep your original implementation
  with Mongoose and Comment it out for viva):

  import Complaint from "../models/Complaint.js";

  export const createComplaint = async (req, res) => {
    // real DB create code...
  };

  export const getComplaints = async (req, res) => {
    // real DB fetch code...
  };

  export const updateComplaintStatus = async (req, res) => {
    // real DB update code...
  };

  export const deleteComplaint = async (req, res) => {
    // real DB delete code...
  };
*/
