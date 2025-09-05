import React, { useState } from "react";
import { FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const LogoIcon = () => (
  <svg
    height="32"
    width="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M3 9.5L12 4L21 9.5V20H3V9.5Z" stroke="#2563EB" strokeWidth="2" />
    <path d="M9 20V14H15V20" stroke="#2563EB" strokeWidth="2" />
  </svg>
);

export default function Header({ navigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth(); 

  const navLinks = [
    { name: "Home", page: "home" },
    { name: "Browse Auctions", page: "browse-auctions" },
    { name: "About Us", page: "about-us" },
    { name: "Contact", page: "contact" },
  ];

  const [showDropdown, setShowDropdown] = useState(false);
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => navigate("home")}
        >
          <LogoIcon />
          <span className="text-2xl font-bold text-gray-900">
            Pro<span className="text-blue-600">Auctions</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate(link.page);
              }}
              className="relative text-gray-600 hover:text-blue-600 transform hover:-translate-y-0.5 transition-all duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
          {user ? (
            <div className="relative">
              <button
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <FiUser size={22} />
                <span className="hidden md:inline">Account</span>
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
                    onClick={() => {
                      setShowDropdown(false);
                      navigate("dashboard");
                    }}
                  >
                    Dashboard
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
                    onClick={() => {
                      setShowDropdown(false);
                      logout();
                      navigate("home");
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate("login")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Login/Register
            </button>
          )}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-600 focus:outline-none"
          >
            {isMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col items-center p-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.page);
                  setIsMenuOpen(false);
                }}
                className="relative text-gray-600 hover:text-blue-600 transform hover:-translate-y-0.5 transition-all duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
            {user ? (
              <div className="w-full">
                <button
                  className="w-full flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 mb-2"
                  onClick={() => {
                    navigate("dashboard");
                    setIsMenuOpen(false);
                  }}
                >
                  <FiUser size={22} />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                    navigate("home");
                  }}
                  className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  navigate("login");
                  setIsMenuOpen(false);
                }}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Login/Register
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
