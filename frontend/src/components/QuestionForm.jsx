import { useState } from "react";
import { addQuestion, updateQuestion } from "../services/questionService";

const CATEGORIES = ["DSA", "Aptitude", "CS Fundamentals", "HR", "Resources"];
const TYPES = ["coding", "mcq", "theory", "hr", "resource"];

const TOPIC_SUGGESTIONS = {
  DSA: [
    "Arrays",
    "Strings",
    "Hashing",
    "Binary Search",
    "Linked List",
    "Stack",
    "Queue",
    "Tree",
    "Graph",
    "Dynamic Programming",
  ],
  Aptitude: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability"],
  "CS Fundamentals": ["DBMS", "Operating System", "Computer Networks", "OOPs", "SQL"],
  HR: ["HR Interview"],
  Resources: ["Placement Resources"],
};

function QuestionForm({ question, setQuestion, mode = "add", questionId = null, onSuccess }) {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setQuestion({
      ...question,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const payload = {
        ...question,
        company: question.company?.trim() || "General",
        platform: question.platform?.trim() || "Internal",
      };

      const data =
        mode === "edit" && questionId
          ? await updateQuestion(questionId, payload)
          : await addQuestion(payload);

      setStatus({
        type: "success",
        message:
          mode === "edit"
            ? "Question updated successfully!"
            : "Question added successfully!",
      });

      if (mode === "add") {
        setQuestion({
          title: "",
          category: "DSA",
          topic: "",
          difficulty: "Easy",
          type: "coding",
          company: "",
          platform: "",
          link: "",
          description: "",
          answer: "",
        });
      }

      if (onSuccess) {
        onSuccess(data.question);
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error.response?.data?.message || "Failed to save question",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const suggestedTopics = TOPIC_SUGGESTIONS[question.category] || [];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 sm:p-8 space-y-5"
    >
      {status.message && (
        <div
          className={`p-3.5 rounded-xl text-sm font-medium ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          {status.message}
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Question Title *
        </label>
        <input
          name="title"
          placeholder="e.g. Two Sum"
          value={question.title || ""}
          onChange={handleChange}
          className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Category *
          </label>
          <select
            name="category"
            value={question.category || "DSA"}
            onChange={handleChange}
            className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Topic *
          </label>
          <input
            name="topic"
            list="topic-suggestions"
            placeholder="e.g. Arrays, DBMS, Quantitative Aptitude"
            value={question.topic || ""}
            onChange={handleChange}
            className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <datalist id="topic-suggestions">
            {suggestedTopics.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Difficulty *
          </label>
          <select
            name="difficulty"
            value={question.difficulty || "Easy"}
            onChange={handleChange}
            className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Question Type
          </label>
          <select
            name="type"
            value={question.type || "coding"}
            onChange={handleChange}
            className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Company
          </label>
          <input
            name="company"
            placeholder="e.g. Amazon, TCS, General"
            value={question.company || ""}
            onChange={handleChange}
            className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Platform
          </label>
          <input
            name="platform"
            placeholder="e.g. LeetCode, GeeksforGeeks, Internal"
            value={question.platform || ""}
            onChange={handleChange}
            className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Practice / Resource Link
        </label>
        <input
          name="link"
          type="url"
          placeholder="https://leetcode.com/problems/..."
          value={question.link || ""}
          onChange={handleChange}
          className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Short Description
        </label>
        <textarea
          name="description"
          rows={2}
          placeholder="Brief problem statement or overview..."
          value={question.description || ""}
          onChange={handleChange}
          className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Model Answer / Key Notes (optional)
        </label>
        <textarea
          name="answer"
          rows={3}
          placeholder="Helpful notes, approach, or HR model answer..."
          value={question.answer || ""}
          onChange={handleChange}
          className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60 transition cursor-pointer"
      >
        {submitting
          ? "Saving..."
          : mode === "edit"
          ? "Save Changes"
          : "Add Question"}
      </button>
    </form>
  );
}

export default QuestionForm;
