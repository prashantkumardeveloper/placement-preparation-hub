import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function NotFound() {
  const { token } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-7xl font-extrabold text-rose-600">404</h1>
        <p className="mt-3 text-2xl font-bold text-slate-900">Page Not Found</p>
        <p className="mt-2 text-slate-600 max-w-md">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to={token ? "/dashboard" : "/"}
          className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
        >
          {token ? "Return to Dashboard" : "Return Home"}
        </Link>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
