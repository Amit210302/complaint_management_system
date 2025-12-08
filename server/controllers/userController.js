import {generateToken} from "../config/utils.js";
import cloudinary from "../config/cloudinary.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";



// Signup a new user (DEMO version – no real DB write for now)
export const signup = async (req, res) => {
  const { fullName, email, password, address } = req.body;

  try {
    if (!fullName || !email || !password || !address) {
      return res
        .status(400)
        .json({ success: false, message: "Missing Details" });
    }

    // 🔴 REAL DB CODE (keep this to show in viva, but commented out so it doesn't crash when Mongo is down)
    /*
    const user = await User.findOne({ email });

    if (user) {
      return res
        .status(400)
        .json({ success: false, message: "Account already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      address,
    });

    const token = generateToken(newUser._id);

    return res.json({
      success: true,
      userData: newUser,
      token,
      message: "Account created successfully",
    });
    */

    // 🟢 DEMO RESPONSE (no DB, no timeout)
    const demoUser = {
      _id: "demo-id-123",
      fullName,
      email,
      address,
    };

    const demoToken = "demo-jwt-token-not-real";

    return res.json({
      success: true,
      userData: demoUser,
      token: demoToken,
      message: "Account created successfully (demo without DB)",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};


// Controller to login a user
// Login user (DEMO version – no real DB read for now)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Missing credentials" });
    }

    // 🔴 REAL DB CODE (keep for viva, but commented out)
    /*
    const userData = await User.findOne({ email });

    if (!userData) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, userData.password);

    if (!isPasswordCorrect) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(userData._id);

    return res.json({
      success: true,
      userData,
      token,
      message: "Login successful",
    });
    */

    // 🟢 DEMO LOGIC:
    const demoUser = {
      _id: "demo-id-123",
      fullName: "Demo User",
      email,
      address: "Demo Hostel Address",
    };

    const token = "demo-jwt-token-not-real";

    return res.json({
      success: true,
      userData: demoUser,
      token,
      message: "Login successful (demo without DB)",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Controller to check if user is authenticated
export const checkAuth = (req, res)=>{
    res.json({success: true, user: req.user});
}

// Controller to update user profile details
export const updateProfile = async (req, res)=>{
    try {
        const { profilePic, address, fullName } = req.body;

        const userId = req.user._id;
        let updatedUser;

        if(!profilePic){
            updatedUser = await User.findByIdAndUpdate(userId, {address, fullName}, {new: true});
        } else{
            const upload = await cloudinary.uploader.upload(profilePic);

            updatedUser = await User.findByIdAndUpdate(userId, {profilePic: upload.secure_url, address, fullName}, {new: true});
        }
        res.json({success: true, user: updatedUser})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}