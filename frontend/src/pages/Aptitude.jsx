import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopicCard from "../components/TopicCard";
import { aptitudeTopics } from "../data/aptitude";
import { getStats } from "../services/questionService";

function Aptitude() {
  const [topicCounts, setTopicCounts] = useState({});

  useEffect(() => {
    getStats()
      .then((data) => {
        const map = {};
        for (const item of data?.stats?.topics || []) {
          if (item.category?.toLowerCase() === "aptitude") {
            map[item.topic.toLowerCase()] = item.count;
          }
        }
        setTopicCounts(map);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6">
          <Link to="/dashboard" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Aptitude Preparation
          </h1>
          <p className="mt-2 text-slate-600">
            Build speed and accuracy across Quantitative Aptitude, Logical Reasoning, and Verbal Ability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {aptitudeTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              count={topicCounts[topic.name.toLowerCase()]}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Aptitude;
