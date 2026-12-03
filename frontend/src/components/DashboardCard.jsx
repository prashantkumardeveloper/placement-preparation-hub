import { Link } from "react-router-dom";

function DashboardCard({ title, description, color, link, count, badge }) {
  return (
    <Link to={link} className="block group">
      <div
        className={`h-full p-6 rounded-2xl shadow-md ${color} text-white group-hover:-translate-y-1 group-hover:shadow-xl transition duration-200 flex flex-col justify-between`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
            {badge && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20">
                {badge}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm sm:text-base text-white/90">{description}</p>
        </div>

        <div className="mt-5 flex items-center justify-between text-sm font-semibold">
          <span>
            {count !== undefined ? `${count} Questions` : "Explore Module"}
          </span>
          <span className="group-hover:translate-x-1 transition">→</span>
        </div>
      </div>
    </Link>
  );
}

export default DashboardCard;
