import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-lg font-bold text-white">Placement Preparation Hub</h2>
            <p className="text-sm text-slate-400 mt-1">
              Structured preparation for DSA, Aptitude, CS Fundamentals, Companies & HR Rounds.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/about" className="hover:text-white transition">About</Link>
            <Link to="/dashboard" className="hover:text-white transition">Dashboard</Link>
            <Link to="/companies" className="hover:text-white transition">Companies</Link>
            <Link to="/resources" className="hover:text-white transition">Resources</Link>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-6 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Placement Preparation Hub. All rights reserved.</span>
          <span>Built with React, Node.js, Express & MongoDB.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
