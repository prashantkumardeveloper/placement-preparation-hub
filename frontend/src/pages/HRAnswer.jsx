import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { hrQuestions } from "../data/hr";

function HRAnswer() {
  const { id } = useParams();
  const question = hrQuestions.find((q) => q.id === Number(id));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link to="/hr" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
          ← Back to HR Questions
        </Link>

        {!question ? (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-slate-900">Question Not Found</h1>
          </div>
        ) : (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
              {question.question}
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {question.answer}
            </p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default HRAnswer;
