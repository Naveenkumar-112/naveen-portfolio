import { useState } from "react";
import { Link } from "react-scroll";
import useTheme from "../../hooks/useTheme";
import {
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
  FaDownload,
} from "react-icons/fa";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b backdrop-blur-xl bg-slate-900/80 border-cyan-500/10">

      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">

        {/* Logo */}

        <h1 className="text-3xl font-bold cursor-pointer text-cyan-400">
          Naveen<span className="text-white">.</span>
        </h1>

        {/* ================= DESKTOP MENU ================= */}

        <ul className="items-center hidden gap-8 text-gray-300 lg:flex">

          <li className="transition cursor-pointer hover:text-cyan-400">
            <Link to="home" smooth duration={500}>
              Home
            </Link>
          </li>

          <li className="transition cursor-pointer hover:text-cyan-400">
            <Link to="about" smooth duration={500}>
              About
            </Link>
          </li>

          <li className="transition cursor-pointer hover:text-cyan-400">
            <Link to="skills" smooth duration={500}>
              Skills
            </Link>
          </li>

          <li className="transition cursor-pointer hover:text-cyan-400">
            <Link to="experience" smooth duration={500}>
              Experience
            </Link>
          </li>

          <li className="transition cursor-pointer hover:text-cyan-400">
            <Link to="projects" smooth duration={500}>
              Projects
            </Link>
          </li>

          <li className="transition cursor-pointer hover:text-cyan-400">
            <Link to="contact" smooth duration={500}>
              Contact
            </Link>
          </li>

        </ul>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center gap-5">

          {/* Resume */}

          <a
            href="/Resume.pdf"
            download
            className="items-center hidden gap-2 px-5 py-2 font-semibold text-white transition rounded-lg md:flex bg-cyan-500 hover:bg-cyan-600"
          >
            <FaDownload />
            Resume
          </a>

          {/* Theme */}

          <button
            onClick={toggleTheme}
            className="text-2xl duration-500 text-cyan-400 hover:rotate-180"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          {/* Mobile Menu */}

          <button
            className="text-3xl lg:hidden text-cyan-400"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t bg-slate-900 border-cyan-500/10">

          <ul className="flex flex-col py-6">

            {[
              "home",
              "about",
              "skills",
              "experience",
              "projects",
              "contact",
            ].map((item) => (
              <li
                key={item}
                className="py-4 text-lg text-center text-gray-300 transition hover:text-cyan-400"
              >
                <Link
                  to={item}
                  smooth
                  duration={500}
                  onClick={closeMenu}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              </li>
            ))}

          </ul>

          <div className="flex justify-center pb-6">

            <a
              href="/Resume.pdf"
              download
              className="px-6 py-3 font-semibold text-white rounded-lg bg-cyan-500 hover:bg-cyan-600"
            >
              Download Resume
            </a>

          </div>

        </div>
      </div>

    </nav>
  );
}

export default Navbar;