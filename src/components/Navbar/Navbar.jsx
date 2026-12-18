import { useState } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import useTheme from "../../hooks/useTheme";
import {
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const navItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = theme === "dark";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 z-50 w-full border-b backdrop-blur-2xl transition-colors duration-500 ${
        isDark
          ? "bg-slate-950/85 border-white/10"
          : "bg-white/85 border-slate-200 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="home" smooth duration={500} className="cursor-pointer">
          <h1 className="text-3xl font-extrabold tracking-tight">
            <span className={isDark ? "text-white" : "text-slate-900"}>
              NK
            </span>
            <span className="text-violet-500">.</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth
              duration={500}
              offset={-75}
              className={`relative cursor-pointer text-sm font-medium transition-colors duration-300 group ${
                isDark
                  ? "text-slate-300 hover:text-violet-400"
                  : "text-slate-600 hover:text-violet-600"
              }`}
            >
              {item}

              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-violet-500 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-5">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            title={`Switch to ${isDark ? "light" : "dark"} theme`}
            className={`text-xl transition-all duration-300 hover:rotate-12 ${
              isDark
                ? "text-yellow-300 hover:text-yellow-200"
                : "text-violet-600 hover:text-violet-800"
            }`}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          {/* Contact Button */}
          <Link
            to="contact"
            smooth
            duration={500}
            className="hidden md:block cursor-pointer px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300"
          >
            Let's Talk
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden text-xl transition-colors ${
              isDark
                ? "text-white hover:text-violet-400"
                : "text-slate-800 hover:text-violet-600"
            }`}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`lg:hidden overflow-hidden border-t transition-colors duration-500 ${
              isDark
                ? "bg-slate-950/95 border-white/10"
                : "bg-white/95 border-slate-200"
            }`}
          >
            <div className="flex flex-col px-8 py-5 gap-5">
              {navItems.map((item) => (
                <Link
                  key={item}
                  to={item.toLowerCase()}
                  smooth
                  duration={500}
                  offset={-75}
                  onClick={() => setMenuOpen(false)}
                  className={`cursor-pointer transition-colors ${
                    isDark
                      ? "text-slate-300 hover:text-violet-400"
                      : "text-slate-600 hover:text-violet-600"
                  }`}
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;