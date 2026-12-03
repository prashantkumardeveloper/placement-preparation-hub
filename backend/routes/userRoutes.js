const express = require("express");
const {
  getBookmarks,
  addBookmark,
  removeBookmark,
  getProgress,
  toggleProgress,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

// Bookmarks
router.get("/bookmarks", getBookmarks);
router.post("/bookmarks/:questionId", addBookmark);
router.delete("/bookmarks/:questionId", removeBookmark);

// Progress Tracking
router.get("/progress", getProgress);
router.post("/progress/:questionId", toggleProgress);

module.exports = router;
