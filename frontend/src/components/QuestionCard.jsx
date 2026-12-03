import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const DIFFICULTY_STYLES = {
  Easy: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-800",
  Hard: "bg-rose-100 text-rose-700",
};

function QuestionCard({ question, onBookmarkChange }) {
  const { token, bookmarkIds, solvedIds, toggleBookmark, toggleSolved } = useAuth();
  const [showAnswer, setShowAnswer] = useState(false);
  const [busyAction, setBusyAction] = useState(null);
  const [actionError, setActionError] = useState("");

  const questionId = question._id ? String(question._id) : null;
  const isBookmarked = questionId ? bookmarkIds.includes(questionId) : false;
  const isSolved = questionId ? solvedIds.includes(questionId) : false;

  const hasValidLink = Boolean(question.link && question.link !== "#");
  const difficultyClass =
    DIFFICULTY_STYLES[question.difficulty] || "bg-slate-100 text-slate-700";

  const handleBookmark = async () => {
    if (!questionId || !token) return;
    setBusyAction("bookmark");
    setActionError("");
    try {
      const nextState = await toggleBookmark(questionId);
      if (onBookmarkChange) {
        onBookmarkChange(questionId, nextState);
      }
    } catch (error) {
      setActionError(error.response?.data?.message || "Failed to update bookmark");
    } finally {
      setBusyAction(null);
    }
  };

  const handleSolved = async () => {
    if (!questionId || !token) return;
    setBusyAction("solved");
    setActionError("");
    try {
      await toggleSolved(questionId);
    } catch (error) {
      setActionError(error.response?.data?.message || "Failed to update progress");
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl border p-5 sm:p-6 transition duration-200 shadow-sm hover:shadow-md ${
        isSolved ? "border-emerald-300 bg-emerald-50/20" : "border-slate-200"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {question.title}
            </h2>
            {isSolved && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                Solved ✓
              </span>
            )}
          </div>

          {question.description && (
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {question.description}
            </p>
          )}

          <div className="flex flex-wrap gap-2 mt-4">
            {question.category && (
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                {question.category}
              </span>
            )}
            {question.topic && (
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
                {question.topic}
              </span>
            )}
            <span className={`${difficultyClass} px-3 py-1 rounded-full text-xs font-semibold`}>
              {question.difficulty}
            </span>
            {question.company && question.company !== "General" && (
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                {question.company}
              </span>
            )}
            {question.platform && (
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                {question.platform}
              </span>
            )}
          </div>
        </div>

        {token && questionId && (
          <div className="flex sm:flex-col gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSolved}
              disabled={busyAction === "solved"}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                isSolved
                  ? "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {busyAction === "solved" ? "Saving..." : isSolved ? "Solved ✓" : "Mark Solved"}
            </button>

            <button
              type="button"
              onClick={handleBookmark}
              disabled={busyAction === "bookmark"}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                isBookmarked
                  ? "bg-amber-400 border-amber-400 text-slate-900 hover:bg-amber-300"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {busyAction === "bookmark"
                ? "Saving..."
                : isBookmarked
                ? "Bookmarked ★"
                : "Bookmark ☆"}
            </button>
          </div>
        )}
      </div>

      {question.answer && (
        <div className="mt-4 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowAnswer((prev) => !prev)}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            {showAnswer ? "Hide Model Answer ▲" : "View Model Answer / Key Points ▼"}
          </button>
          {showAnswer && (
            <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {question.answer}
            </div>
          )}
        </div>
      )}

      {actionError && (
        <p className="mt-3 text-xs text-rose-600 font-medium">{actionError}</p>
      )}

      {hasValidLink && (
        <div className="mt-4">
          <a
            href={question.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition"
          >
            Solve Question <span>→</span>
          </a>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;
