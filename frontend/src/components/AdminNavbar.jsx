import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminNavbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition ${
      isActive ? "bg-amber-400 text-slate-900" : "text-slate-200 hover:text-white hover:bg-slate-800"
    }`;

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center gap-4">
        <Link to="/admin" className="text-xl font-bold tracking-tight whitespace-nowrap shrink-0 flex items-center gap-2">
          <span className="text-amber-400">Admin</span>
          <span>Hub</span>
        </Link>

        <div className="hidden md:flex items-center gap-2 lg:gap-3">
          <NavLink to="/admin" end className={linkClass}>
            Overview
          </NavLink>
          <NavLink to="/admin/questions" className={linkClass}>
            Manage Questions
          </NavLink>
          <NavLink to="/admin/add-question" className={linkClass}>
            Add Question
          </NavLink>
          <NavLink to="/admin/students" className={linkClass}>
            Manage Users
          </NavLink>
          <Link
            to="/dashboard"
            className="px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
          >
            Student View
          </Link>
          <button
            onClick={handleLogout}
            className="bg-rose-500 hover:bg-rose-600 px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition cursor-pointer"
          >
            Logout
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle admin navigation"
          className="md:hidden p-2 rounded-lg hover:bg-slate-800 cursor-pointer"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 px-4 py-3 space-y-2 bg-slate-900">
          <NavLink to="/admin" end className="block px-3 py-2 rounded-lg hover:bg-slate-800" onClick={() => setMenuOpen(false)}>
            Overview
          </NavLink>
          <NavLink to="/admin/questions" className="block px-3 py-2 rounded-lg hover:bg-slate-800" onClick={() => setMenuOpen(false)}>
            Manage Questions
          </NavLink>
          <NavLink to="/admin/add-question" className="block px-3 py-2 rounded-lg hover:bg-slate-800" onClick={() => setMenuOpen(false)}>
            Add Question
          </NavLink>
          <NavLink to="/admin/students" className="block px-3 py-2 rounded-lg hover:bg-slate-800" onClick={() => setMenuOpen(false)}>
            Manage Users
          </NavLink>
          <Link to="/dashboard" className="block px-3 py-2 rounded-lg hover:bg-slate-800" onClick={() => setMenuOpen(false)}>
            Student View
          </Link>
          <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-lg bg-rose-500 font-semibold cursor-pointer">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default AdminNavbar;
