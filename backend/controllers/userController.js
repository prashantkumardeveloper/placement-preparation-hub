const mongoose = require("mongoose");
const User = require("../models/User");
const Question = require("../models/Question");

/**
 * Get all bookmarked questions for the authenticated user.
 */
const getBookmarks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("bookmarks");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const bookmarks = (user.bookmarks || []).filter(Boolean);

    return res.status(200).json({
      success: true,
      count: bookmarks.length,
      bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch bookmarks",
    });
  }
};

/**
 * Add a question to the authenticated user's bookmarks.
 */
const addBookmark = async (req, res) => {
  try {
    const { questionId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { bookmarks: questionId } },
      { returnDocument: "after" }
    ).select("bookmarks");

    return res.status(200).json({
      success: true,
      message: "Question bookmarked",
      bookmarks: user.bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to bookmark question",
    });
  }
};

/**
 * Remove a question from the authenticated user's bookmarks.
 */
const removeBookmark = async (req, res) => {
  try {
    const { questionId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { bookmarks: questionId } },
      { returnDocument: "after" }
    ).select("bookmarks");

    return res.status(200).json({
      success: true,
      message: "Bookmark removed",
      bookmarks: user.bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to remove bookmark",
    });
  }
};

/**
 * Get authenticated user's solved progress and category breakdown.
 */
const getProgress = async (req, res) => {
  try {
    const [user, allQuestions] = await Promise.all([
      User.findById(req.user._id).select("solvedQuestions bookmarks"),
      Question.find().select("_id category difficulty"),
    ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const solvedSet = new Set((user.solvedQuestions || []).map((id) => id.toString()));
    const categoryStats = {};
    const difficultyStats = {
      Easy: { total: 0, solved: 0 },
      Medium: { total: 0, solved: 0 },
      Hard: { total: 0, solved: 0 },
    };

    let solvedCount = 0;

    for (const q of allQuestions) {
      const cat = q.category || "Other";
      if (!categoryStats[cat]) {
        categoryStats[cat] = { total: 0, solved: 0 };
      }
      categoryStats[cat].total += 1;

      if (difficultyStats[q.difficulty]) {
        difficultyStats[q.difficulty].total += 1;
      }

      if (solvedSet.has(q._id.toString())) {
        solvedCount += 1;
        categoryStats[cat].solved += 1;
        if (difficultyStats[q.difficulty]) {
          difficultyStats[q.difficulty].solved += 1;
        }
      }
    }

    const totalQuestions = allQuestions.length;
    const completionPercentage =
      totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;

    return res.status(200).json({
      success: true,
      progress: {
        solvedQuestionIds: Array.from(solvedSet),
        bookmarkIds: (user.bookmarks || []).map((id) => id.toString()),
        solvedCount,
        totalQuestions,
        completionPercentage,
        byCategory: categoryStats,
        byDifficulty: difficultyStats,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch progress",
    });
  }
};

/**
 * Toggle solved status for a question.
 */
const toggleProgress = async (req, res) => {
  try {
    const { questionId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    const user = await User.findById(req.user._id).select("solvedQuestions");
    const alreadySolved = user.solvedQuestions.some(
      (id) => id.toString() === questionId
    );

    const updateOp = alreadySolved
      ? { $pull: { solvedQuestions: questionId } }
      : { $addToSet: { solvedQuestions: questionId } };

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updateOp, {
      returnDocument: "after",
    }).select("solvedQuestions");

    return res.status(200).json({
      success: true,
      solved: !alreadySolved,
      message: alreadySolved ? "Marked as unsolved" : "Marked as solved",
      solvedQuestions: updatedUser.solvedQuestions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update progress",
    });
  }
};

module.exports = {
  getBookmarks,
  addBookmark,
  removeBookmark,
  getProgress,
  toggleProgress,
};
