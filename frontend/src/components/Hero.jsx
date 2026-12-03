import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Hero() {
  const { token } = useAuth();

  return (
    <section className="bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-blue-100 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
          All-in-One Campus Placement Platform
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
          Crack Your Dream Placement with Confidence
        </h1>

        <p className="mt-5 text-base sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Master Data Structures & Algorithms, Aptitude, CS Fundamentals, Company-Wise Questions, and HR Interviews while tracking your daily progress.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to={token ? "/dashboard" : "/signup"}
            className="px-7 py-3.5 rounded-xl bg-white text-blue-700 font-bold text-base shadow-lg hover:bg-blue-50 transition"
          >
            {token ? "Go to Dashboard" : "Get Started Free"}
          </Link>
          <Link
            to={token ? "/dsa" : "/about"}
            className="px-7 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-semibold text-base hover:bg-white/20 transition"
          >
            {token ? "Explore DSA Sheet" : "Learn More"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
