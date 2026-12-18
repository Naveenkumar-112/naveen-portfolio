import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaHeart,
  FaCode,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-scroll";
import useTheme from "../../hooks/useTheme";

const quickLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Certifications", id: "certifications" },
  { name: "Contact", id: "contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/Naveenkumar-112",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/naveen-kumar-1b78b8374",
  },
  {
    name: "Email",
    icon: <FaEnvelope />,
    url: "mailto:rnknaveen032@gmail.com",
  },
];

function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-slate-400" : "text-slate-600";
  const textMuted = isDark ? "text-slate-500" : "text-slate-500";

  return (
    <footer
      className={`relative overflow-hidden border-t px-6 pt-20 transition-colors duration-500 ${
        isDark
          ? "border-white/10 bg-[#070A13] text-white"
          : "border-slate-200 bg-[#F1F4FC] text-slate-900"
      }`}
    >
      {/* BACKGROUND EFFECTS */}

      <div
        className={`pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full blur-[120px] ${
          isDark ? "bg-purple-600/10" : "bg-purple-400/15"
        }`}
      />

      <div
        className={`pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full blur-[120px] ${
          isDark ? "bg-cyan-500/10" : "bg-cyan-400/15"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* MAIN FOOTER */}

        <div className="grid gap-14 pb-16 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Link
              to="home"
              smooth
              duration={700}
              className="inline-block cursor-pointer"
            >
              <h2 className="text-4xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                  Naveen
                </span>

                <span className="text-purple-500">.</span>
              </h2>
            </Link>

            <p className={`mt-5 max-w-md text-base leading-8 ${textSecondary}`}>
              Aspiring AI Engineer and Software Developer passionate about
              building intelligent applications, exploring Generative AI,
              and creating meaningful digital experiences.
            </p>

            {/* LOCATION */}

            <div className={`mt-6 flex items-center gap-3 text-sm ${textSecondary}`}>
              <FaMapMarkerAlt className="text-cyan-500" />
              Chennai, India
            </div>

            {/* AVAILABILITY */}

            <div
              className={`mt-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 ${
                isDark
                  ? "border-emerald-400/20 bg-emerald-400/5"
                  : "border-emerald-200 bg-emerald-50"
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-medium text-emerald-600">
                Open to Opportunities
              </span>
            </div>
          </motion.div>

          {/* QUICK LINKS */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className={`mb-7 text-lg font-bold ${textPrimary}`}>
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.id}
                  smooth
                  duration={600}
                  offset={-70}
                  className={`group flex w-fit cursor-pointer items-center gap-2 text-sm transition hover:translate-x-1 hover:text-cyan-500 ${textSecondary}`}
                >
                  <FaArrowRight className="text-[10px] opacity-0 transition group-hover:opacity-100" />

                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* CONNECT */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className={`mb-7 text-lg font-bold ${textPrimary}`}>
              Let's Connect
            </h3>

            <p className={`mb-6 text-sm leading-7 ${textSecondary}`}>
              Have an opportunity, project idea, or just want to connect?
              Feel free to reach out.
            </p>

            {/* SOCIAL LINKS */}

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={
                    social.name === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.name}
                  title={social.name}
                  whileHover={{ y: -5, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border text-xl transition ${
                    isDark
                      ? "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
                      : "border-slate-200 bg-white text-slate-600 shadow-sm hover:border-cyan-400/50 hover:bg-cyan-50 hover:text-cyan-600"
                  }`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* EMAIL */}

            <a
              href="mailto:rnknaveen032@gmail.com"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-violet-500"
            >
              rnknaveen032@gmail.com

              <FaArrowRight className="text-xs" />
            </a>
          </motion.div>
        </div>

        {/* GRADIENT DIVIDER */}

        <div
          className={`h-px w-full bg-gradient-to-r from-transparent ${
            isDark ? "via-slate-600/60" : "via-slate-300"
          } to-transparent`}
        />

        {/* BOTTOM FOOTER */}

        <div className="flex flex-col items-center justify-between gap-6 py-8 text-center sm:flex-row sm:text-left">

          {/* COPYRIGHT */}

          <p className={`flex flex-wrap items-center justify-center gap-2 text-sm ${textMuted}`}>
            © {new Date().getFullYear()} Naveen Kumar.

            Crafted with

            <FaHeart className="text-red-500" />

            and

            <FaCode className="text-cyan-500" />

            All rights reserved.
          </p>

          {/* BACK TO TOP */}

          <Link
            to="home"
            smooth
            duration={700}
            aria-label="Back to top"
            className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-600 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:bg-cyan-500 hover:text-white hover:shadow-lg hover:shadow-cyan-500/30"
          >
            <FaArrowUp className="transition-transform duration-300 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;