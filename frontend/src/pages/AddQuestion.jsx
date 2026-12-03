import { useState } from "react";
import { Link } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import QuestionForm from "../components/QuestionForm";

function AddQuestion() {
  const [question, setQuestion] = useState({
    title: "",
    category: "DSA",
    topic: "",
    difficulty: "Easy",
    type: "coding",
    company: "",
    platform: "",
    link: "",
    description: "",
    answer: "",
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6">
          <Link to="/admin/questions" className="text-sm font-semibold text-blue-600 hover:underline">
            ← Back to Manage Questions
          </Link>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">
          Add New Question
        </h1>

        <QuestionForm question={question} setQuestion={setQuestion} mode="add" />
      </div>
    </div>
  );
}

export default AddQuestion;
