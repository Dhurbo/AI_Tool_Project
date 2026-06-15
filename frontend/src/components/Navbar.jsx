import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-xl font-bold text-indigo-700 tracking-wide"
        >
          AI Tool Finder
        </Link>

        <Link
          to="/admin/login"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
        >
          Admin Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
