import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import { getAdminStats } from "../services/adminService";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAdminStats();
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin overview.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getAdminStats()
      .then((data) => {
        if (!active) return;
        setStats(data.stats);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || "Failed to load admin overview.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Admin Control Center
          </h1>
          <p className="mt-1 text-slate-600">
            Manage platform questions, monitor categories, and administer student accounts.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between">
            <span className="text-sm text-rose-700 font-medium">{error}</span>
            <button
              type="button"
              onClick={fetchStats}
              className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Live Stats Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Total Questions</p>
            <p className="text-3xl font-extrabold text-blue-600 mt-2">
              {loading ? "—" : stats?.totalQuestions ?? 0}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Registered Students</p>
            <p className="text-3xl font-extrabold text-emerald-600 mt-2">
              {loading ? "—" : stats?.totalStudents ?? 0}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Admin Accounts</p>
            <p className="text-3xl font-extrabold text-purple-600 mt-2">
              {loading ? "—" : stats?.totalAdmins ?? 0}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Active Categories</p>
            <p className="text-3xl font-extrabold text-amber-600 mt-2">
              {loading ? "—" : stats?.categories?.length ?? 0}
            </p>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/admin/add-question"
            className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-7 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition"
          >
            <h2 className="text-2xl font-bold">Add Question</h2>
            <p className="mt-2 text-blue-100 text-sm">
              Publish a new DSA, Aptitude, CS Fundamental, Company, or HR question.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold">Create new →</span>
          </Link>

          <Link
            to="/admin/questions"
            className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-2xl p-7 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition"
          >
            <h2 className="text-2xl font-bold">Manage Questions</h2>
            <p className="mt-2 text-purple-100 text-sm">
              Search, filter, edit, or delete questions across the entire database.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold">Open manager →</span>
          </Link>

          <Link
            to="/admin/students"
            className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-7 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition"
          >
            <h2 className="text-2xl font-bold">Manage Students</h2>
            <p className="mt-2 text-emerald-100 text-sm">
              View student registrations, manage roles, and moderate accounts.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold">View users →</span>
          </Link>
        </div>

        {/* Category Breakdown & Recent Users */}
        {!loading && stats && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Content by Category</h2>
              <div className="space-y-3">
                {(stats.categories || []).map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <span className="font-semibold text-slate-700">{item.category}</span>
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                      {item.count} Questions
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Registrations</h2>
              <div className="space-y-3">
                {(stats.recentUsers || []).map((u) => (
                  <div
                    key={u._id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                        u.role === "admin"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
