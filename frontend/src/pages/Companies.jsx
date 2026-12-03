import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopicCard from "../components/TopicCard";
import { companies } from "../data/company";

function Companies() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6">
          <Link to="/dashboard" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Company-Wise Preparation
            </h1>
            <p className="mt-2 text-slate-600">
              Explore coding, technical, aptitude, and interview questions asked by top recruiters.
            </p>
          </div>
          <Link
            to="/resources"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition self-start"
          >
            Placement Prep Resources →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <TopicCard key={company.id} topic={company} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Companies;
