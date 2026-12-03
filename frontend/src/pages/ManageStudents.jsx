import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import { useAuth } from "../context/AuthContext";
import {
  deleteAdminUser,
  getAdminUsers,
  updateUserRole,
} from "../services/adminService";

function ManageStudents() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let active = true;
    getAdminUsers()
      .then((data) => {
        if (!active) return;
        setUsers(data.users || []);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || "Failed to load users.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleToggleRole = async (targetUser) => {
    const nextRole = targetUser.role === "admin" ? "student" : "admin";
    setBusyId(targetUser._id);
    setError("");
    try {
      const data = await updateUserRole(targetUser._id, nextRole);
      setUsers((prev) =>
        prev.map((u) => (u._id === targetUser._id ? data.user : u))
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update role.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (targetUser) => {
    if (!window.confirm(`Delete user "${targetUser.name}" (${targetUser.email})?`)) {
      return;
    }
    setBusyId(targetUser._id);
    setError("");
    try {
      await deleteAdminUser(targetUser._id);
      setUsers((prev) => prev.filter((u) => u._id !== targetUser._id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user.");
    } finally {
      setBusyId(null);
    }
  };

  const filtered = users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      u.name?.toLowerCase().includes(term) ||
      u.email?.toLowerCase().includes(term) ||
      u.college?.toLowerCase().includes(term);
    return matchesRole && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Manage Users ({filtered.length})
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Review student registrations, solved counts, and manage role permissions.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by name, email, or college..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-white border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-white border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        {loading ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
            Loading users...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
            No users matched your search.
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
                  <th className="py-3.5 px-4">Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">College</th>
                  <th className="py-3.5 px-4">Solved</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((u) => {
                  const isSelf = String(u._id) === String(currentUser?.id || currentUser?._id);
                  return (
                    <tr key={u._id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        {u.name} {isSelf && <span className="text-xs text-blue-600">(You)</span>}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{u.email}</td>
                      <td className="py-3.5 px-4 text-slate-600">{u.college || "—"}</td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {(u.solvedQuestions || []).length}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                            u.role === "admin"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          disabled={isSelf || busyId === u._id}
                          onClick={() => handleToggleRole(u)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          {u.role === "admin" ? "Make Student" : "Make Admin"}
                        </button>
                        <button
                          type="button"
                          disabled={isSelf || busyId === u._id}
                          onClick={() => handleDelete(u)}
                          className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-semibold text-xs hover:bg-rose-100 disabled:opacity-40 cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageStudents;
