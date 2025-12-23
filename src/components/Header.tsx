import { Link } from "react-router-dom";
import { useState } from "react";
import { NAV_MENU } from "../constants/data";
import { useIsMobile } from "../hooks/useMediaQuery";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo Section */}
          <Link
            to="/"
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <div className="bg-linear-to-br from-blue-300 to-purple-400 rounded-lg p-2 shadow-lg">
              <div className="w-10 h-10 flex items-center justify-center text-white font-bold text-lg">
                ⭐
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-500">
                Math Ignitia
              </h1>
              <p className="text-xs text-gray-500">Global Math Education</p>
            </div>
          </Link>

          {/* Navigation Menu */}
          <nav className={`hidden lg:flex space-x-2`}>
            {NAV_MENU.map((item, index) => (
              <Link
                key={index}
                to={item.url}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  item.isHighlight
                    ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobile && isMenuOpen && (
          <nav className="pb-4 space-y-2 lg:hidden">
            {NAV_MENU.map((item, index) => (
              <Link
                key={index}
                to={item.url}
                className={`block px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  item.isHighlight
                    ? "bg-linear-to-r from-blue-600 to-purple-600 text-white"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
