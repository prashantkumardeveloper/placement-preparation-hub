import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getStats } from "../services/questionService";
import { getProgress } from "../services/userService";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, bookmarkIds, solvedIds } = useAuth();
  const [stats, setStats] = useState({
    totalQuestions: 0,
    dsa: 0,
    aptitude: 0,
    csFundamentals: 0,
    hr: 0,
    companies: 0,
    distinctCompaniesCount: 0,
  });
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [statsRes, progressRes] = await Promise.all([
        getStats(),
        getProgress().catch(() => null),
      ]);
      if (statsRes?.stats) {
        setStats(statsRes.stats);
      }
      if (progressRes?.progress) {
        setProgress(progressRes.progress);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load dashboard stats.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([getStats(), getProgress().catch(() => null)])
      .then(([statsRes, progressRes]) => {
        if (!active) return;
        if (statsRes?.stats) setStats(statsRes.stats);
        if (progressRes?.progress) setProgress(progressRes.progress);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || "Unable to load dashboard stats.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const totalQuestions = progress?.totalQuestions ?? stats.totalQuestions ?? 0;
  const solvedCount = solvedIds.length || progress?.solvedCount || 0;
  const completionPct =
    totalQuestions > 0 ? Math.min(100, Math.round((solvedCount / totalQuestions) * 100)) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Welcome back, {user?.name?.split(" ")[0] || "Student"}
            </h1>
            <p className="mt-1 text-slate-600 text-sm sm:text-base">
              Pick a module below to continue your placement preparation.
            </p>
          </div>
          <Link
            to="/profile"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition self-start"
          >
            View Student Profile →
          </Link>
        </div>

        {error && (
          <div className="mb-6 bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between gap-4">
            <span className="text-sm text-rose-700 font-medium">{error}</span>
            <button
              type="button"
              onClick={fetchDashboardData}
              className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Progress Overview Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
          <div className="grid sm:grid-cols-4 gap-4 items-center">
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-700 mb-2">
                <span>Overall Preparation Progress</span>
                <span className="text-blue-600">{completionPct}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {loading ? "Loading progress..." : `${solvedCount} of ${totalQuestions} questions marked solved`}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-center">
              <p className="text-xs font-semibold text-slate-500 uppercase">Solved</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">{solvedCount}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-center">
              <p className="text-xs font-semibold text-slate-500 uppercase">Bookmarked</p>
              <p className="text-2xl font-extrabold text-amber-500 mt-1">{bookmarkIds.length}</p>
            </div>
          </div>
        </div>

        {/* Module Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard
            title="DSA Preparation"
            description="Arrays, Strings, Hashing, Binary Search, Trees, Graphs & DP"
            color="bg-gradient-to-br from-blue-600 to-blue-700"
            link="/dsa"
            count={loading ? undefined : stats.dsa}
            badge="10 Topics"
          />

          <DashboardCard
            title="Aptitude"
            description="Quantitative Aptitude, Logical Reasoning & Verbal Ability"
            color="bg-gradient-to-br from-emerald-600 to-teal-700"
            link="/aptitude"
            count={loading ? undefined : stats.aptitude}
            badge="3 Tracks"
          />

          <DashboardCard
            title="CS Fundamentals"
            description="DBMS, Operating Systems, Computer Networks, OOPs & SQL"
            color="bg-gradient-to-br from-purple-600 to-indigo-700"
            link="/cs-fundamentals"
            count={loading ? undefined : stats.csFundamentals}
            badge="5 Subjects"
          />

          <DashboardCard
            title="Companies"
            description="TCS, Infosys, Wipro, Accenture, Amazon, Microsoft & Google"
            color="bg-gradient-to-br from-orange-500 to-amber-600"
            link="/companies"
            count={loading ? undefined : stats.companies}
            badge={`${stats.distinctCompaniesCount || 7} Companies`}
          />

          <DashboardCard
            title="Bookmarks"
            description="Quickly revisit your saved questions for final revision"
            color="bg-gradient-to-br from-pink-600 to-rose-600"
            link="/bookmarks"
            count={bookmarkIds.length}
          />

          <DashboardCard
            title="HR Interview & Resources"
            description="Top behavioral answers & structured preparation roadmaps"
            color="bg-gradient-to-br from-slate-700 to-slate-900"
            link="/hr"
            count={loading ? undefined : stats.hr}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
