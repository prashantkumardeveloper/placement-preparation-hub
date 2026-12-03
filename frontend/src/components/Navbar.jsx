import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `px-2.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition ${
      isActive
        ? "bg-white/20 text-white"
        : "text-blue-100 hover:text-white hover:bg-white/10"
    }`;

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center gap-4">
        <Link
          to={token ? "/dashboard" : "/"}
          className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <span>Placement Preparation Hub</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {token ? (
            <>
              <NavLink to="/dashboard" className={navClass}>
                Dashboard
              </NavLink>
              <NavLink to="/dsa" className={navClass}>
                DSA
              </NavLink>
              <NavLink to="/aptitude" className={navClass}>
                Aptitude
              </NavLink>
              <NavLink to="/cs-fundamentals" className={navClass}>
                CS Core
              </NavLink>
              <NavLink to="/companies" className={navClass}>
                Companies
              </NavLink>
              <NavLink to="/bookmarks" className={navClass}>
                Bookmarks
              </NavLink>
              <NavLink to="/profile" className={navClass}>
                Profile
              </NavLink>
              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-amber-400 text-slate-900 hover:bg-amber-300 transition"
                >
                  Admin
                </NavLink>
              )}
              <span className="ml-2 text-sm text-blue-100 font-medium hidden xl:inline">
                Hi, {user?.name?.split(" ")[0] || "Student"}
              </span>
              <button
                onClick={handleLogout}
                className="ml-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-3.5 py-1.5 rounded-lg transition cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/" end className={navClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navClass}>
                About
              </NavLink>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>
              <Link
                to="/signup"
                className="ml-1 bg-white text-blue-700 hover:bg-blue-50 text-sm font-semibold px-4 py-1.5 rounded-lg transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer"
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

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/15 bg-blue-800 px-4 py-3 space-y-1.5">
          {token ? (
            <>
              <NavLink to="/dashboard" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Dashboard
              </NavLink>
              <NavLink to="/dsa" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                DSA Preparation
              </NavLink>
              <NavLink to="/aptitude" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Aptitude
              </NavLink>
              <NavLink to="/cs-fundamentals" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                CS Fundamentals
              </NavLink>
              <NavLink to="/companies" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Companies & Resources
              </NavLink>
              <NavLink to="/bookmarks" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Bookmarks
              </NavLink>
              <NavLink to="/profile" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Profile ({user?.name || "Student"})
              </NavLink>
              {user?.role === "admin" && (
                <NavLink to="/admin" className="block px-3 py-2 rounded-lg bg-amber-400 text-slate-900 font-semibold" onClick={() => setMenuOpen(false)}>
                  Admin Panel
                </NavLink>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg bg-rose-500 hover:bg-rose-600 font-semibold mt-2 cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/" end className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/about" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                About
              </NavLink>
              <NavLink to="/login" className="block px-3 py-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(false)}>
                Login
              </NavLink>
              <NavLink to="/signup" className="block px-3 py-2 rounded-lg bg-white text-blue-700 font-semibold" onClick={() => setMenuOpen(false)}>
                Sign Up
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
