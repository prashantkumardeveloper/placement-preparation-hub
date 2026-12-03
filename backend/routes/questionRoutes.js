const express = require("express");

const {
  getQuestions,
  getQuestionById,
  getStats,
  addQuestion,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/questionController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Public Routes
router.get("/stats", getStats);
router.get("/", getQuestions);
router.get("/:id", getQuestionById);

// Admin Routes
router.post("/", protect, adminOnly, addQuestion);
router.put("/:id", protect, adminOnly, updateQuestion);
router.delete("/:id", protect, adminOnly, deleteQuestion);

module.exports = router;
