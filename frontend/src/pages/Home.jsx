import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ContactSupport from "../components/ContactSupport";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  {
    title: "Structured DSA Sheet",
    description:
      "Practice curated Arrays, Strings, Hashing, Binary Search, Linked Lists, Stacks, Queues, Trees, Graphs, and DP problems.",
    accent: "text-blue-600 bg-blue-50",
  },
  {
    title: "Aptitude & CS Fundamentals",
    description:
      "Prepare Quantitative, Logical, Verbal Ability alongside DBMS, OS, Computer Networks, OOPs, and SQL interviews.",
    accent: "text-emerald-600 bg-emerald-50",
  },
  {
    title: "Company Prep & Progress Tracking",
    description:
      "Target TCS, Infosys, Wipro, Accenture, Amazon, Microsoft, and Google while bookmarking key questions and tracking completion.",
    accent: "text-purple-600 bg-purple-50",
  },
];

function Home() {
  const { token } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Hero />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Everything You Need for Campus Placements
          </h2>
          <p className="mt-3 text-slate-600">
            One organized workspace for coding rounds, aptitude tests, technical fundamentals, and HR interviews.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${item.accent}`}
              >
                Core Module
              </span>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              Ready to start your placement journey?
            </h3>
            <p className="mt-1 text-slate-600 text-sm sm:text-base">
              Create your free student account to save bookmarks and track solved questions across every module.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to={token ? "/dashboard" : "/signup"}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              {token ? "Open Dashboard" : "Create Free Account"}
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
            >
              About Hub
            </Link>
          </div>
        </div>

        <ContactSupport />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
