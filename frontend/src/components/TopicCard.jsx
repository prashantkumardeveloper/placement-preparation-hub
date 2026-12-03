import { Link } from "react-router-dom";

function TopicCard({ topic, count }) {
  return (
    <Link to={topic.route} className="block group">
      <div className="h-full bg-white border border-slate-200 shadow-sm rounded-2xl p-6 group-hover:border-blue-300 group-hover:shadow-md group-hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">
              {topic.name}
            </h2>
            {count !== undefined && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                {count} Qs
              </span>
            )}
          </div>
          {topic.description && (
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {topic.description}
            </p>
          )}
        </div>

        <span className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600">
          Practice now <span className="ml-1 group-hover:translate-x-1 transition">→</span>
        </span>
      </div>
    </Link>
  );
}

export default TopicCard;
