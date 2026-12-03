const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Question title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },

    topic: {
      type: String,
      required: [true, "Topic is required"],
      trim: true,
    },

    difficulty: {
      type: String,
      required: [true, "Difficulty is required"],
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },

    company: {
      type: String,
      trim: true,
      default: "General",
    },

    platform: {
      type: String,
      trim: true,
      default: "Internal",
    },

    link: {
      type: String,
      trim: true,
      default: "",
    },

    type: {
      type: String,
      enum: ["coding", "mcq", "theory", "hr", "resource"],
      default: "coding",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    answer: {
      type: String,
      trim: true,
      default: "",
    },

    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

questionSchema.index({ category: 1, topic: 1 });
questionSchema.index({ company: 1 });

module.exports = mongoose.model("Question", questionSchema);
