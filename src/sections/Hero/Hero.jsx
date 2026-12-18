import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaDownload,
  FaCode,
  FaRobot,
  FaMapMarkerAlt,
  FaArrowDown,
  FaPaintBrush,
} from "react-icons/fa";

import useTheme from "../../hooks/useTheme";
import profile from "../../assets/images/profile.jpg.jpg";

function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="home"
      className={`relative min-h-screen overflow-hidden pt-28 transition-colors duration-500 ${
        isDark
          ? "bg-[#080B16] text-white"
          : "bg-[#F8F9FF] text-slate-900"
      }`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <div
          className={`absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full blur-[130px] ${
            isDark ? "bg-violet-700/20" : "bg-violet-300/30"
          }`}
        />

        <div
          className={`absolute top-40 right-0 w-[450px] h-[450px] rounded-full blur-[130px] ${
            isDark ? "bg-blue-700/20" : "bg-blue-300/30"
          }`}
        />

        <div
          className={`absolute bottom-0 left-1/3 w-[350px] h-[350px] rounded-full blur-[120px] ${
            isDark ? "bg-cyan-700/10" : "bg-cyan-300/20"
          }`}
        />

        {/* Grid Pattern */}
        <div
          className={`absolute inset-0 ${
            isDark
              ? "opacity-[0.035]"
              : "opacity-[0.045]"
          }`}
          style={{
            backgroundImage:
              "linear-gradient(rgba(120,120,150,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(120,120,150,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-12 lg:gap-8 min-h-[calc(100vh-120px)]">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 text-center lg:text-left pb-16 lg:pb-0"
          >

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium mb-7 ${
                isDark
                  ? "bg-white/5 border-white/10 text-slate-300"
                  : "bg-white border-violet-200 text-slate-700 shadow-sm"
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>

              Open to Internship & Career Opportunities
            </motion.div>

            {/* Introduction */}
            <p
              className={`text-lg font-medium mb-3 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Hello, I'm
            </p>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-tight">
              Naveen
              <span className="block bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Kumar.
              </span>
            </h1>

            {/* Animated Designation */}
            <div
              className={`mt-6 text-xl sm:text-2xl lg:text-3xl font-semibold ${
                isDark ? "text-slate-200" : "text-slate-700"
              }`}
            >
              I'm a{" "}
              <span className="text-violet-500">
                <TypeAnimation
                  sequence={[
                    "AI Engineer",
                    1800,
                    "Java Developer",
                    1800,
                    "UI/UX Designer",
                    1800,
                    "Generative AI Enthusiast",
                    1800,
                    "Software Developer",
                    1800,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </div>

            {/* Description */}
            <p
              className={`mt-7 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-8 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              A passionate Computer Science student interested in building
              intelligent applications, developing software solutions and
              creating meaningful digital experiences through AI, Java
              development and UI/UX design.
            </p>

            {/* Skill Tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-7">

              {[
                { icon: <FaRobot />, label: "Artificial Intelligence" },
                { icon: <FaCode />, label: "Java Development" },
                { icon: <FaPaintBrush />, label: "UI/UX Design" },
              ].map((skill, index) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.15 }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? "bg-white/5 border-white/10 text-slate-300 hover:border-violet-500/50"
                      : "bg-white border-slate-200 text-slate-700 shadow-sm hover:border-violet-300"
                  }`}
                >
                  <span className="text-violet-500">
                    {skill.icon}
                  </span>
                  {skill.label}
                </motion.div>
              ))}

            </div>

            {/* Location */}
            <div
              className={`flex items-center justify-center lg:justify-start gap-2 mt-7 text-sm ${
                isDark ? "text-slate-500" : "text-slate-500"
              }`}
            >
              <FaMapMarkerAlt className="text-violet-500" />
              Chennai, India
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-9">

              <Link
                to="projects"
                smooth
                duration={700}
                offset={-70}
                className="group cursor-pointer flex items-center gap-3 px-7 py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 to-blue-600 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-1 transition-all duration-300"
              >
                Explore My Work

                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="/Resume.pdf.pdf"
                download
                className={`flex items-center gap-3 px-7 py-4 rounded-xl font-semibold border transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                    : "border-slate-300 bg-white text-slate-800 hover:border-violet-400 shadow-sm"
                }`}
              >
                <FaDownload className="text-violet-500" />
                Download Resume
              </a>

            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-5 mt-9">

              <span
                className={`text-sm ${
                  isDark ? "text-slate-500" : "text-slate-500"
                }`}
              >
                Connect with me
              </span>

              <a
                href="https://github.com/Naveenkumar-112"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={`text-xl transition-all duration-300 hover:text-violet-500 hover:-translate-y-1 ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/naveen-kumar-1b78b8374"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={`text-xl transition-all duration-300 hover:text-blue-500 hover:-translate-y-1 ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                <FaLinkedin />
              </a>

            </div>
          </motion.div>

          {/* RIGHT PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="order-1 lg:order-2 flex justify-center items-center pt-8 lg:pt-0"
          >

            <div className="relative w-[290px] h-[340px] sm:w-[390px] sm:h-[430px] flex items-center justify-center">

              {/* Animated Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] rounded-full border border-dashed border-violet-500/40"
              />

              {/* Outer Glow */}
              <div className="absolute w-[270px] h-[270px] sm:w-[370px] sm:h-[370px] rounded-full bg-gradient-to-br from-violet-500/20 via-blue-500/20 to-cyan-500/20 blur-2xl" />

              {/* Profile Image */}
              <div className="relative z-10 w-[250px] h-[250px] sm:w-[340px] sm:h-[340px] rounded-full p-2 bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 shadow-2xl shadow-violet-500/20">

                <div
                  className={`w-full h-full rounded-full overflow-hidden border-4 ${
                    isDark ? "border-[#080B16]" : "border-white"
                  }`}
                >
                  <img
                    src={profile}
                    alt="Naveen Kumar"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

              </div>

              {/* AI Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute z-20 top-2 -left-3 sm:top-5 sm:-left-8 flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl ${
                  isDark
                    ? "bg-[#151A2B] border-white/10"
                    : "bg-white border-slate-200 shadow-slate-300/40"
                }`}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-violet-500/15 text-violet-500 text-xl">
                  <FaRobot />
                </div>

                <div>
                  <p
                    className={`text-sm font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    AI & Technology
                  </p>

                  <p className="text-xs text-slate-500">
                    Building intelligent solutions
                  </p>
                </div>
              </motion.div>

              {/* UI/UX Floating Card */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute z-20 bottom-3 -right-3 sm:bottom-5 sm:-right-8 flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl ${
                  isDark
                    ? "bg-[#151A2B] border-white/10"
                    : "bg-white border-slate-200 shadow-slate-300/40"
                }`}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-500/15 text-blue-500 text-xl">
                  <FaPaintBrush />
                </div>

                <div>
                  <p
                    className={`text-sm font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    UI/UX Design
                  </p>

                  <p className="text-xs text-slate-500">
                    Creative experiences
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-widest ${
          isDark ? "text-slate-500" : "text-slate-400"
        }`}
      >
        <span>SCROLL TO EXPLORE</span>
        <FaArrowDown />
      </motion.div>

    </section>
  );
}

export default Hero;