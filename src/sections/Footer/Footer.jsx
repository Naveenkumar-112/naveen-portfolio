import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";
import { Link } from "react-scroll";

function Footer() {
  return (
    <footer className="transition-colors duration-500 bg-white border-t border-gray-300 dark:bg-slate-950 dark:border-slate-800">

      <div className="px-6 mx-auto max-w-7xl py-14">

        {/* Top */}

        <div className="grid gap-12 md:grid-cols-3">

          {/* Logo */}

          <div>

            <h2 className="text-4xl font-bold text-cyan-400">
              Naveen
              <span className="text-gray-900 dark:text-white">
                .
              </span>
            </h2>

            <p className="mt-4 leading-8 text-gray-600 dark:text-gray-400">
              Passionate Java Full Stack Developer focused on building
              responsive web applications with Java, Spring Boot,
              React and modern technologies.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-gray-900 dark:text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-600 dark:text-gray-400">

              <Link
                to="home"
                smooth
                duration={500}
                className="transition cursor-pointer hover:text-cyan-400"
              >
                Home
              </Link>

              <Link
                to="about"
                smooth
                duration={500}
                className="transition cursor-pointer hover:text-cyan-400"
              >
                About
              </Link>

              <Link
                to="skills"
                smooth
                duration={500}
                className="transition cursor-pointer hover:text-cyan-400"
              >
                Skills
              </Link>

              <Link
                to="projects"
                smooth
                duration={500}
                className="transition cursor-pointer hover:text-cyan-400"
              >
                Projects
              </Link>

              <Link
                to="contact"
                smooth
                duration={500}
                className="transition cursor-pointer hover:text-cyan-400"
              >
                Contact
              </Link>

            </div>

          </div>

          {/* Connect */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-gray-900 dark:text-white">
              Connect With Me
            </h3>

            <div className="flex gap-5 text-2xl">

              <a
                href="https://github.com/Naveenkumar-112"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-12 h-12 text-gray-700 transition bg-gray-200 rounded-full dark:bg-slate-800 dark:text-white hover:bg-cyan-500 hover:text-white"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/naveen-kumar-1b78b8374"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-12 h-12 text-gray-700 transition bg-gray-200 rounded-full dark:bg-slate-800 dark:text-white hover:bg-cyan-500 hover:text-white"
              >
                <FaLinkedin />
              </a>

              <Link
                to="contact"
                smooth
                duration={700}
                className="flex items-center justify-center w-12 h-12 text-gray-700 transition bg-gray-200 rounded-full cursor-pointer dark:bg-slate-800 dark:text-white hover:bg-cyan-500 hover:text-white"
              >
                <FaEnvelope />
              </Link>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="my-10 border-t border-gray-300 dark:border-slate-800"></div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <p className="flex items-center gap-2 text-gray-600 dark:text-gray-400">

            © {new Date().getFullYear()} Naveen Kumar

            <FaHeart className="text-red-500" />

            All Rights Reserved.

          </p>

          <Link
            to="home"
            smooth
            duration={500}
            className="cursor-pointer"
          >

            <div
              className="flex items-center justify-center text-white transition duration-300 rounded-full w-14 h-14 bg-cyan-500 hover:bg-cyan-600 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/40"
            >
              <FaArrowUp size={22} />
            </div>

          </Link>

        </div>

      </div>

    </footer>
  );
}

export default Footer;