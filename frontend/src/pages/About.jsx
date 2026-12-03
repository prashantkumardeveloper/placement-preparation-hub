import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const TRACKS = [
  { name: "DSA Preparation", details: "10 structured topics from Arrays & Hashing to Trees, Graphs & DP." },
  { name: "Aptitude Preparation", details: "Quantitative Aptitude, Logical Reasoning, and Verbal Ability." },
  { name: "CS Fundamentals", details: "DBMS, Operating Systems, Computer Networks, OOPs, and SQL." },
  { name: "Company-Wise & HR", details: "Curated questions from TCS, Infosys, Wipro, Accenture, Amazon, Microsoft, and Google." },
];

function About() {
  const { token } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide">
            About the Platform
          </span>

          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Placement Preparation Hub
          </h1>

          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Placement Preparation Hub is a full-stack web platform built to help engineering students prepare systematically for campus placements and technical interviews without scattering across dozens of disconnected spreadsheets and websites.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-8">
            {TRACKS.map((track) => (
              <div
                key={track.name}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <h2 className="text-lg font-bold text-slate-900">{track.name}</h2>
                <p className="mt-1.5 text-sm text-slate-600">{track.details}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-900">Built for Consistency</h3>
              <p className="text-sm text-slate-600">
                Track solved questions, bookmark important problems for revision, and manage your placement profile.
              </p>
            </div>
            <Link
              to={token ? "/dashboard" : "/signup"}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shrink-0"
            >
              {token ? "Go to Dashboard" : "Get Started"}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default About;
