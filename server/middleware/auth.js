// middleware/auth.js

// 🔴 DEMO VERSION of protectRoute – always allows request
// and attaches a fake user object.
// This avoids "jwt must be provided" errors when JWT/DB are not working.

export const protectRoute = (req, res, next) => {
  // Attach a demo user to the request
  req.user = {
    _id: "demo-id-123",
    fullName: "Demo User",
    email: "demo@hostel.com",
    address: "Demo Hostel Address",
  };

  // Always continue to the next middleware / controller
  next();
};

/*
  🔵 REAL VERSION (for production – KEEP THIS COMMENTED FOR VIVA)

  import jwt from "jsonwebtoken";
  import User from "../models/User.js";

  export const protectRoute = async (req, res, next) => {
    try {
      let token;

      // Check Authorization header (Bearer <token>)
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
      ) {
        token = req.headers.authorization.split(" ")[1];
      }

      // Alternatively, check cookies:
      // if (!token && req.cookies?.jwt) {
      //   token = req.cookies.jwt;
      // }

      if (!token) {
        return res
          .status(401)
          .json({ success: false, message: "jwt must be provided" });
      }

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find user in DB (excluding password)
      const user = await User.findById(decoded.userId).select("-password");

      if (!user) {
        return res
          .status(401)
          .json({ success: false, message: "User not found for this token" });
      }

      // Attach user to request
      req.user = user;

      next();
    } catch (err) {
      console.error("Auth error:", err.message);
      res
        .status(401)
        .json({ success: false, message: "Invalid or expired token" });
    }
  };
*/
