const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is not configured");
  }
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  college: user.college || "",
  branch: user.branch || "",
  graduationYear: user.graduationYear || null,
  targetRole: user.targetRole || "Software Engineer",
  bio: user.bio || "",
  skills: Array.isArray(user.skills) ? user.skills : [],
  bookmarks: Array.isArray(user.bookmarks) ? user.bookmarks : [],
  solvedQuestions: Array.isArray(user.solvedQuestions) ? user.solvedQuestions : [],
  createdAt: user.createdAt,
});

/**
 * Register a new student account.
 */
const register = async (req, res) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 2 characters",
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Public signup always creates student accounts
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      token,
      user: formatUser(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || "Registration failed",
    });
  }
};

/**
 * Authenticate user and return JWT.
 */
const login = async (req, res) => {
  try {
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!EMAIL_REGEX.test(email) || !password) {
      return res.status(400).json({
        success: false,
        message: "Valid email and password are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: formatUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Login failed",
    });
  }
};

/**
 * Get authenticated user's profile.
 */
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: formatUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch profile",
    });
  }
};

/**
 * Update authenticated user's profile fields.
 */
const updateProfile = async (req, res) => {
  try {
    const updates = {};
    const { name, college, branch, graduationYear, targetRole, bio, skills } = req.body;

    if (name !== undefined) {
      const trimmedName = typeof name === "string" ? name.trim() : "";
      if (trimmedName.length < 2) {
        return res.status(400).json({
          success: false,
          message: "Name must be at least 2 characters",
        });
      }
      updates.name = trimmedName;
    }

    if (college !== undefined) updates.college = String(college).trim().slice(0, 120);
    if (branch !== undefined) updates.branch = String(branch).trim().slice(0, 80);
    if (targetRole !== undefined) updates.targetRole = String(targetRole).trim().slice(0, 80);
    if (bio !== undefined) updates.bio = String(bio).trim().slice(0, 500);

    if (graduationYear !== undefined) {
      if (graduationYear === "" || graduationYear === null) {
        updates.graduationYear = null;
      } else {
        const parsedYear = Number(graduationYear);
        if (!Number.isInteger(parsedYear) || parsedYear < 1990 || parsedYear > 2040) {
          return res.status(400).json({
            success: false,
            message: "Please provide a valid graduation year",
          });
        }
        updates.graduationYear = parsedYear;
      }
    }

    if (skills !== undefined) {
      const skillArray = Array.isArray(skills)
        ? skills
        : String(skills).split(",");
      updates.skills = skillArray
        .map((s) => String(s).trim())
        .filter(Boolean)
        .slice(0, 20);
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: formatUser(user),
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update profile",
    });
  }
};

/**
 * Update password for authenticated user.
 */
const changePassword = async (req, res) => {
  try {
    const currentPassword = typeof req.body.currentPassword === "string" ? req.body.currentPassword : "";
    const newPassword = typeof req.body.newPassword === "string" ? req.body.newPassword : "";

    if (!currentPassword || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Current password and a new password (min 6 chars) are required",
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update password",
    });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  formatUser,
};
