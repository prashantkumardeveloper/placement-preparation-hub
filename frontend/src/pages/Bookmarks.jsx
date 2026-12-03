import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import QuestionCard from "../components/QuestionCard";
import { getBookmarks } from "../services/userService";

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookmarks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getBookmarks();
      setBookmarks(data.bookmarks || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookmarks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getBookmarks()
      .then((data) => {
        if (!active) return;
        setBookmarks(data.bookmarks || []);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || "Failed to load bookmarks.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleBookmarkChange = (questionId, isNowBookmarked) => {
    if (!isNowBookmarked) {
      setBookmarks((prev) => prev.filter((q) => String(q._id) !== String(questionId)));
    }
  };

  const filtered = bookmarks.filter((q) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return (
      q.title?.toLowerCase().includes(term) ||
      q.topic?.toLowerCase().includes(term) ||
      q.category?.toLowerCase().includes(term) ||
      q.company?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Saved Bookmarks
            </h1>
            <p className="mt-1 text-slate-600 text-sm sm:text-base">
              Review questions you marked for revision ({bookmarks.length} saved).
            </p>
          </div>
          <Link
            to="/dsa"
            className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition self-start"
          >
            Browse Questions
          </Link>
        </div>

        {bookmarks.length > 0 && (
          <input
            type="text"
            placeholder="Search saved bookmarks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-300 px-4 py-2.5 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div key={n} className="h-32 bg-white border border-slate-200 rounded-2xl p-6 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
            <p className="text-rose-700 font-semibold">{error}</p>
            <button
              type="button"
              onClick={fetchBookmarks}
              className="mt-4 px-5 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((question) => (
              <QuestionCard
                key={question._id}
                question={question}
                onBookmarkChange={handleBookmarkChange}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-xl mx-auto">
            <div className="text-4xl mb-3">★</div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
              {bookmarks.length === 0 ? "No Bookmarks Yet" : "No Matching Bookmarks"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mb-6">
              {bookmarks.length === 0
                ? "Click the Bookmark button on any DSA, Aptitude, CS, or Company question to save it here."
                : "Try adjusting your search query."}
            </p>
            {bookmarks.length === 0 && (
              <Link
                to="/dsa"
                className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Explore DSA Sheet
              </Link>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Bookmarks;
