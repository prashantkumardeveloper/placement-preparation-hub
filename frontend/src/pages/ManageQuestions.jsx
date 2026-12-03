import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import QuestionForm from "../components/QuestionForm";
import { deleteQuestion, getQuestions } from "../services/questionService";

function ManageQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let active = true;
    getQuestions()
      .then((data) => {
        if (!active) return;
        setQuestions(data.questions || []);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || "Failed to load questions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This action cannot be undone.`)) {
      return;
    }
    setDeletingId(id);
    try {
      await deleteQuestion(id);
      setQuestions((prev) => prev.filter((q) => q._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete question.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditSuccess = (updated) => {
    setQuestions((prev) =>
      prev.map((q) => (q._id === updated._id ? updated : q))
    );
    setEditingQuestion(null);
  };

  const categories = ["All", "DSA", "Aptitude", "CS Fundamentals", "HR", "Resources"];

  const filtered = questions.filter((q) => {
    const matchesCat = categoryFilter === "All" || q.category === categoryFilter;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      q.title?.toLowerCase().includes(term) ||
      q.topic?.toLowerCase().includes(term) ||
      q.company?.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Manage Questions ({filtered.length})
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Edit details, update difficulty or links, or remove outdated questions.
            </p>
          </div>
          <Link
            to="/admin/add-question"
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition self-start"
          >
            + Add Question
          </Link>
        </div>

        {error && (
          <div className="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
            {error}
          </div>
        )}

        {editingQuestion && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-bold text-slate-900">
                Editing: {editingQuestion.title}
              </h2>
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel Edit ✕
              </button>
            </div>
            <QuestionForm
              question={editingQuestion}
              setQuestion={setEditingQuestion}
              mode="edit"
              questionId={editingQuestion._id}
              onSuccess={handleEditSuccess}
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by title, topic, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-white border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
            Loading questions...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
            No questions match your search.
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Topic</th>
                  <th className="py-3.5 px-4">Difficulty</th>
                  <th className="py-3.5 px-4">Company</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((q) => (
                  <tr key={q._id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {q.title}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{q.category}</td>
                    <td className="py-3.5 px-4 text-slate-600">{q.topic}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                        {q.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{q.company}</td>
                    <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingQuestion({ ...q });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-semibold text-xs hover:bg-blue-100 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === q._id}
                        onClick={() => handleDelete(q._id, q.title)}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-semibold text-xs hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
                      >
                        {deletingId === q._id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageQuestions;
