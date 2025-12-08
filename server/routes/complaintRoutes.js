// server/routes/complaintRoutes.js
import express from "express";
import { protectRoute } from "../middleware/auth.js";
import {
  createComplaint,
  getComplaints,
  updateComplaintStatus,
  deleteComplaint,
} from "../controllers/complaintController.js";

const complaintRouter = express.Router();

// GET /api/complaint  -> list all complaints
complaintRouter.get("/", protectRoute, getComplaints);

// POST /api/complaint -> create new complaint
complaintRouter.post("/", protectRoute, createComplaint);

// PATCH /api/complaint/:id -> update complaint status
complaintRouter.patch("/:id", protectRoute, updateComplaintStatus);

// DELETE /api/complaint/:id -> delete complaint
complaintRouter.delete("/:id", protectRoute, deleteComplaint);

export default complaintRouter;
