

import { useState } from "react";
import {
  FaChartPie,
  FaExchangeAlt,
  FaLightbulb,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";
import { useStore } from "../store/useStore";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import { FaWallet } from "react-icons/fa";
const Navbar = () => {
  const { role, setRole } = useStore();
  const { darkMode, setDarkMode } = useTheme();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false); // ✅ separate dropdown state

  const control =
    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base border transition-all duration-300 " +
    "bg-gray-100 dark:bg-white/5 " +
    "text-gray-800 dark:text-white " +
    "border-gray-300 dark:border-white/20 " +
    "hover:bg-gray-200 dark:hover:bg-white/10";

  return (
    <div
      className="
      sticky top-0 z-50
      bg-white/80 dark:bg-[#0f172a]/80
      backdrop-blur-md
      border-b border-gray-200 dark:border-white/10
      text-gray-900 dark:text-white
    "
    >
      {/* Top Bar */}
      <div className="flex justify-between items-center px-4 sm:px-8 py-4">
        
        {/* Logo */}
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
          FinTrack
        </h1>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center gap-4">

          <button onClick={() => navigate("/")} className={control}>
            <FaChartPie /> Dashboard
          </button>

          <button onClick={() => navigate("/transactions")} className={control}>
            <FaExchangeAlt /> Transactions
          </button>

          <button onClick={() => navigate("/insights")} className={control}>
            <FaLightbulb /> Insights
          </button>

          {/* 🔥 ROLE DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setRoleOpen(!roleOpen)}
              className={`${control} flex items-center`}
            >
              {role === "admin" ? "Admin" : "Viewer"}
              <FaChevronDown className="text-xs" />
            </button>

            {roleOpen && (
              <div
                className="
                  absolute right-0 mt-2 w-32 rounded-lg shadow-lg z-50
                  bg-white dark:bg-[#1e293b]
                  border border-gray-200 dark:border-white/10
                "
              >
                <div
                  onClick={() => {
                    setRole("viewer");
                    setRoleOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  Viewer
                </div>

                <div
                  onClick={() => {
                    setRole("admin");
                    setRoleOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  Admin
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={control}
          >
{darkMode ? <FaMoon /> : <FaSun />}          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="
            sm:hidden p-2 rounded-lg border
            bg-gray-100 dark:bg-white/5
            text-gray-800 dark:text-white
            border-gray-300 dark:border-white/20
          "
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="
          sm:hidden flex flex-col px-4 pb-4 gap-3
          bg-white dark:bg-[#0f172a]
          border-t border-gray-200 dark:border-white/10
        "
        >
          <button
            onClick={() => {
              navigate("/");
              setMenuOpen(false);
            }}
            className={control}
          >
            <FaChartPie /> Dashboard
          </button>

          <button
            onClick={() => {
              navigate("/transactions");
              setMenuOpen(false);
            }}
            className={control}
          >
            <FaExchangeAlt /> Transactions
          </button>

          <button
            onClick={() => {
              navigate("/insights");
              setMenuOpen(false);
            }}
            className={control}
          >
            <FaLightbulb /> Insights
          </button>

          {/* 🔥 ROLE DROPDOWN MOBILE */}
          <div className="relative">
            <button
              onClick={() => setRoleOpen(!roleOpen)}
              className={`${control} w-full justify-between`}
            >
              {role === "admin" ? "Admin" : "Viewer"}
              <FaChevronDown className="text-xs" />
            </button>

            {roleOpen && (
              <div
                className="
                  mt-2 w-full rounded-lg shadow-lg
                  bg-white dark:bg-[#1e293b]
                  border border-gray-200 dark:border-white/10
                "
              >
                <div
                  onClick={() => {
                    setRole("viewer");
                    setRoleOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  Viewer
                </div>

                <div
                  onClick={() => {
                    setRole("admin");
                    setRoleOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  Admin
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={control}
          >
{darkMode ? <FaMoon /> : <FaSun />}          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;