import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../config/siteConfig";

function Footer() {
  const { name, tagline, developer, support } = SITE_CONFIG;

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-lg font-bold text-white">{name}</h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">{tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Platform
            </h3>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
              <Link to="/about" className="hover:text-white transition">
                About
              </Link>
              <Link to="/dashboard" className="hover:text-white transition">
                Dashboard
              </Link>
              <Link to="/companies" className="hover:text-white transition">
                Companies
              </Link>
              <Link to="/resources" className="hover:text-white transition">
                Resources
              </Link>
            </div>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              {support.heading}
            </h3>
            <div className="mt-3 space-y-2.5 text-sm">
              <a
                href={`mailto:${support.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-blue-300 transition break-words sm:whitespace-nowrap"
              >
                <svg
                  className="w-4 h-4 text-blue-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>{support.email}</span>
              </a>
              <a
                href={`tel:${support.phoneHref}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-300 transition"
              >
                <svg
                  className="w-4 h-4 text-emerald-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>{support.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <span>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </span>
          <span className="font-medium text-slate-300">{developer.credit}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
