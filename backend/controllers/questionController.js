const mongoose = require("mongoose");
const Question = require("../models/Question");

const ALLOWED_FIELDS = [
  "title",
  "category",
  "topic",
  "difficulty",
  "company",
  "platform",
  "link",
  "type",
  "description",
  "answer",
  "tags",
];

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const pickQuestionPayload = (body) => {
  const payload = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      payload[field] = body[field];
    }
  }
  if (typeof payload.tags === "string") {
    payload.tags = payload.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return payload;
};

/**
 * Get questions with optional case-insensitive filters and search.
 */
const getQuestions = async (req, res) => {
  try {
    const filter = {};
    const { category, topic, company, difficulty, type, search } = req.query;

    if (category) {
      filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }
    if (topic) {
      filter.topic = new RegExp(`^${escapeRegex(topic)}$`, "i");
    }
    if (company) {
      filter.company = new RegExp(`^${escapeRegex(company)}$`, "i");
    }
    if (difficulty) {
      filter.difficulty = new RegExp(`^${escapeRegex(difficulty)}$`, "i");
    }
    if (type) {
      filter.type = new RegExp(`^${escapeRegex(type)}$`, "i");
    }
    if (search) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), "i");
      filter.$or = [
        { title: searchRegex },
        { topic: searchRegex },
        { category: searchRegex },
        { company: searchRegex },
        { description: searchRegex },
        { tags: searchRegex },
      ];
    }

    const questions = await Question.find(filter).sort({ createdAt: 1, _id: 1 });

    return res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch questions",
    });
  }
};

/**
 * Get a single question by ID.
 */
const getQuestionById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      question,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch question",
    });
  }
};

/**
 * Get category, topic, and company counts for dashboard stats.
 */
const getStats = async (req, res) => {
  try {
    const [
      totalQuestions,
      dsa,
      aptitude,
      csFundamentals,
      hr,
      companyQuestions,
      distinctCompanies,
      topicBreakdown,
    ] = await Promise.all([
      Question.countDocuments(),
      Question.countDocuments({ category: /^DSA$/i }),
      Question.countDocuments({ category: /^Aptitude$/i }),
      Question.countDocuments({ category: /^CS Fundamentals$/i }),
      Question.countDocuments({ category: /^HR$/i }),
      Question.countDocuments({
        company: { $exists: true, $nin: ["", "General"] },
      }),
      Question.distinct("company", {
        company: { $exists: true, $nin: ["", "General"] },
      }),
      Question.aggregate([
        {
          $group: {
            _id: { category: "$category", topic: "$topic" },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.category": 1, "_id.topic": 1 } },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalQuestions,
        dsa,
        aptitude,
        csFundamentals,
        hr,
        companies: companyQuestions,
        distinctCompaniesCount: distinctCompanies.length,
        companyList: distinctCompanies.sort(),
        topics: topicBreakdown.map((item) => ({
          category: item._id.category,
          topic: item._id.topic,
          count: item.count,
        })),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch statistics",
    });
  }
};

/**
 * Add a new question (Admin only).
 */
const addQuestion = async (req, res) => {
  try {
    const payload = pickQuestionPayload(req.body);
    const question = await Question.create(payload);

    return res.status(201).json({
      success: true,
      message: "Question Added Successfully",
      question,
    });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({
      success: false,
      message: error.message || "Failed to add question",
    });
  }
};

/**
 * Update a question by ID (Admin only).
 */
const updateQuestion = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const payload = pickQuestionPayload(req.body);
    const question = await Question.findByIdAndUpdate(req.params.id, payload, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Question Updated Successfully",
      question,
    });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({
      success: false,
      message: error.message || "Failed to update question",
    });
  }
};

/**
 * Delete a question by ID (Admin only).
 */
const deleteQuestion = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Question Deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete question",
    });
  }
};

module.exports = {
  getQuestions,
  getQuestionById,
  getStats,
  addQuestion,
  updateQuestion,
  deleteQuestion,
};
