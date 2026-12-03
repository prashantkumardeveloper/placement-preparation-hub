const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [80, "Name cannot exceed 80 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },

    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    college: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },

    branch: {
      type: String,
      trim: true,
      default: "",
      maxlength: 80,
    },

    graduationYear: {
      type: Number,
      default: null,
    },

    targetRole: {
      type: String,
      trim: true,
      default: "Software Engineer",
      maxlength: 80,
    },

    bio: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },

    skills: {
      type: [String],
      default: [],
    },

    bookmarks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
      },
    ],

    solvedQuestions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
