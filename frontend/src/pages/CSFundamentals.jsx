import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopicCard from "../components/TopicCard";
import { csTopics } from "../data/csFundamentals";
import { getStats } from "../services/questionService";

function CSFundamentals() {
  const [topicCounts, setTopicCounts] = useState({});

  useEffect(() => {
    getStats()
      .then((data) => {
        const map = {};
        for (const item of data?.stats?.topics || []) {
          if (item.category?.toLowerCase() === "cs fundamentals") {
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
            CS Fundamentals
          </h1>
          <p className="mt-2 text-slate-600">
            Revise DBMS, Operating Systems, Computer Networks, OOPs, and SQL before technical rounds.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {csTopics.map((topic) => (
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

export default CSFundamentals;
