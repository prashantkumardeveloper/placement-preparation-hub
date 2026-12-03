import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import QuestionCard from "./QuestionCard";
import { getQuestions } from "../services/questionService";
import { useAuth } from "../context/AuthContext";

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

function QuestionExplorer({
  title,
  subtitle = "",
  queryParams = {},
  backLink = "/dashboard",
  backLabel = "Back to Dashboard",
}) {
  const { solvedIds } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const serializedParams = JSON.stringify(queryParams);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const parsed = JSON.parse(serializedParams);
      const data = await getQuestions(parsed);
      setQuestions(data.questions || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load questions. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [serializedParams]);

  useEffect(() => {
    let active = true;
    const parsed = JSON.parse(serializedParams);
    getQuestions(parsed)
      .then((data) => {
        if (!active) return;
        setQuestions(data.questions || []);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || "Failed to load questions. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [serializedParams]);

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return questions.filter((q) => {
      const matchesDifficulty = difficulty === "All" || q.difficulty === difficulty;
      const matchesSearch =
        !query ||
        q.title?.toLowerCase().includes(query) ||
        q.topic?.toLowerCase().includes(query) ||
        q.company?.toLowerCase().includes(query) ||
        q.description?.toLowerCase().includes(query);
      return matchesDifficulty && matchesSearch;
    });
  }, [questions, search, difficulty]);

  const solvedInTopic = useMemo(
    () => questions.filter((q) => solvedIds.includes(String(q._id))).length,
    [questions, solvedIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6">
          <Link
            to={backLink}
            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            ← {backLabel}
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-slate-600 text-sm sm:text-base">{subtitle}</p>
            )}
          </div>

          {!loading && !error && (
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 shrink-0">
              Progress: <span className="text-emerald-600">{solvedInTopic}</span> / {questions.length} Solved
            </div>
          )}
        </div>

        {/* Search & Difficulty Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by title, topic, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-white border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex gap-1.5 bg-white border border-slate-200 p-1 rounded-xl shrink-0 overflow-x-auto">
            {DIFFICULTIES.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  difficulty === level
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Content States */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-32 bg-white border border-slate-200 rounded-2xl p-6 animate-pulse"
              >
                <div className="h-5 bg-slate-200 rounded w-1/3 mb-3" />
                <div className="h-4 bg-slate-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
            <p className="text-rose-700 font-semibold">{error}</p>
            <button
              type="button"
              onClick={fetchQuestions}
              className="mt-4 px-5 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : filteredQuestions.length > 0 ? (
          <div className="space-y-4">
            {filteredQuestions.map((question) => (
              <QuestionCard key={question._id || question.id} question={question} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="text-slate-600 text-base font-medium">
              No questions matched your current filters.
            </p>
            {(search || difficulty !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setDifficulty("All");
                }}
                className="mt-3 text-sm font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default QuestionExplorer;
