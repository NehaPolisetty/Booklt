import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b border-gray-200">
      <nav className="max-w-6xl mx-auto p-4 flex justify-between items-center">
        {/* Dummy Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://www.highwaydelite.com/assets/logo2-B7c2KXHT.webp"
            alt="highway delite Logo"
            className="h-15 w-auto brightness-0"
          />
        </Link>

        {/* Search Bar */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search experiences"
            className="px-4 py-2 border border-gray-300 rounded-lg w-64 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-yellow"
          />
          <button className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded-lg hover:bg-yellow-500">
            Search
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
