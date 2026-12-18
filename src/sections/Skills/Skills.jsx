import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaJava,
  FaPython,
  FaCode,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaRobot,
  FaServer,
  FaDatabase,
  FaCloud,
  FaBrain,
  FaPaintBrush,
  FaChartBar,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

import useTheme from "../../hooks/useTheme";

const skills = [
  {
    name: "Java",
    category: "Programming",
    level: "Intermediate",
    icon: FaJava,
    description: "Core Java, object-oriented programming and programming fundamentals.",
  },
  {
    name: "Python",
    category: "Programming",
    level: "Basic",
    icon: FaPython,
    description: "Python fundamentals, scripting, data preprocessing and ML basics.",
  },
  {
    name: "C Programming",
    category: "Programming",
    level: "Basic",
    icon: FaCode,
    description: "Programming fundamentals, functions and problem-solving.",
  },
  {
    name: "JavaScript",
    category: "Programming",
    level: "Basic",
    icon: FaCode,
    description: "JavaScript fundamentals and interactive web development.",
  },
  {
    name: "React.js",
    category: "Frontend",
    level: "Basic",
    icon: FaReact,
    description: "Component-based development, props, state and React hooks.",
  },
  {
    name: "HTML5",
    category: "Frontend",
    level: "Intermediate",
    icon: FaHtml5,
    description: "Semantic HTML and structured web development.",
  },
  {
    name: "CSS3",
    category: "Frontend",
    level: "Intermediate",
    icon: FaCss3Alt,
    description: "Responsive layouts, styling and modern CSS techniques.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Basic",
    icon: FaCode,
    description: "Utility-first styling and responsive interface development.",
  },
  {
    name: "Python Flask",
    category: "Backend",
    level: "Basic",
    icon: FaServer,
    description: "Backend application development and REST API integration.",
  },
  {
    name: "REST APIs",
    category: "Backend",
    level: "Basic",
    icon: FaCode,
    description: "HTTP methods, API requests, responses and integration.",
  },
  {
    name: "Spring Boot",
    category: "Backend",
    level: "Beginner",
    icon: FaServer,
    description: "Basic familiarity with Java backend development concepts.",
  },
  {
    name: "MySQL",
    category: "Database",
    level: "Intermediate",
    icon: FaDatabase,
    description: "SQL queries, relational databases and data management.",
  },
  {
    name: "MongoDB",
    category: "Database",
    level: "Basic",
    icon: FaDatabase,
    description: "Document-oriented databases and CRUD operations.",
  },
  {
    name: "Git",
    category: "Tools",
    level: "Basic",
    icon: FaGitAlt,
    description: "Version control, commits and project management.",
  },
  {
    name: "GitHub",
    category: "Tools",
    level: "Intermediate",
    icon: FaGithub,
    description: "Repository management, code hosting and collaboration.",
  },
  {
    name: "VS Code",
    category: "Tools",
    level: "Intermediate",
    icon: FaCode,
    description: "Development environment for coding and debugging.",
  },
  {
    name: "IntelliJ IDEA",
    category: "Tools",
    level: "Basic",
    icon: FaCode,
    description: "Java development environment and project management.",
  },
  {
    name: "Kaggle",
    category: "Tools",
    level: "Basic",
    icon: FaChartBar,
    description: "Working with datasets and data science resources.",
  },
  {
    name: "Machine Learning",
    category: "AI & Cloud",
    level: "Basic",
    icon: FaBrain,
    description: "ML fundamentals, data preparation and model training and testing.",
  },
  {
    name: "Generative AI",
    category: "AI & Cloud",
    level: "Basic",
    icon: FaRobot,
    description: "Generative AI concepts and AI-powered application development.",
  },
  {
    name: "AWS Cloud",
    category: "AI & Cloud",
    level: "Learning",
    icon: FaCloud,
    description: "Learning cloud computing concepts and AWS core services.",
  },
  {
    name: "Data Preprocessing",
    category: "AI & Cloud",
    level: "Basic",
    icon: FaChartBar,
    description: "Cleaning, preparing and transforming datasets.",
  },
  {
    name: "Data Visualization",
    category: "AI & Cloud",
    level: "Basic",
    icon: FaChartBar,
    description: "Presenting insights through charts and visual representations.",
  },
  {
    name: "Figma",
    category: "UI/UX",
    level: "Basic",
    icon: FaPaintBrush,
    description: "Wireframes, prototypes and user interface design.",
  },
  {
    name: "Wireframing",
    category: "UI/UX",
    level: "Basic",
    icon: FaCode,
    description: "Planning layouts and user interface structures.",
  },
  {
    name: "Prototyping",
    category: "UI/UX",
    level: "Basic",
    icon: FaPaintBrush,
    description: "Creating interactive design prototypes and user flows.",
  },
  {
    name: "Responsive Design",
    category: "UI/UX",
    level: "Basic",
    icon: FaCode,
    description: "Designing interfaces for different screen sizes.",
  },
];

const categories = [
  "All",
  "Programming",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "AI & Cloud",
  "UI/UX",
];

const featuredSkills = ["Java", "Python", "React.js", "Machine Learning"];

function Skills() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const getLevelColor = (level) => {
    if (level === "Intermediate") {
      return isDark ? "text-cyan-300" : "text-cyan-700";
    }

    if (level === "Learning") {
      return isDark ? "text-amber-300" : "text-amber-700";
    }

    if (level === "Beginner") {
      return isDark ? "text-blue-300" : "text-blue-700";
    }

    return isDark ? "text-violet-300" : "text-violet-700";
  };

  const cardStyle = isDark
    ? "border-white/10 bg-white/[0.035]"
    : "border-slate-200 bg-white shadow-sm";

  const primaryText = isDark ? "text-white" : "text-slate-900";
  const secondaryText = isDark ? "text-gray-400" : "text-slate-600";

  return (
    <section
      id="skills"
      className={`relative overflow-hidden px-5 py-28 transition-colors duration-500 md:px-12 ${
        isDark
          ? "bg-[#080B16] text-white"
          : "bg-[#F1F4FC] text-slate-900"
      }`}
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-500">
            MY TECHNICAL EXPERTISE
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <h2 className={`max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-6xl ${primaryText}`}>
              The tools behind
              <br />
              <span className="bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                what I create.
              </span>
            </h2>

            <p className={`max-w-md text-sm leading-7 md:text-base ${secondaryText}`}>
              A growing collection of technologies, development tools
              and creative skills that I use to turn ideas into
              practical digital solutions.
            </p>

          </div>
        </motion.div>

        {/* Main Layout */}
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.5fr]">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`relative overflow-hidden rounded-[2rem] border p-8 md:p-10 transition-colors duration-500 ${
              isDark
                ? "border-white/10 bg-gradient-to-br from-[#17172e] via-[#101629] to-[#0b1420]"
                : "border-slate-200 bg-gradient-to-br from-white via-violet-50 to-blue-50 shadow-lg shadow-slate-200/50"
            }`}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-500/15 blur-[80px]" />

            <div className="relative z-10">

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-500">
                CORE TECHNOLOGIES
              </span>

              <h3 className={`mt-5 text-3xl font-bold leading-snug ${primaryText}`}>
                Building with
                <br />
                <span className={secondaryText}>technology.</span>
              </h3>

              <p className={`mt-5 text-sm leading-7 ${secondaryText}`}>
                My primary focus is software development,
                programming fundamentals and exploring AI-powered
                solutions.
              </p>

              <div className={`my-9 h-px ${isDark ? "bg-white/10" : "bg-slate-200"}`} />

              <p className={`mb-5 text-xs font-semibold uppercase tracking-widest ${
                isDark ? "text-gray-500" : "text-slate-500"
              }`}>
                Featured skills
              </p>

              <div className="space-y-3">

                {featuredSkills.map((name) => {
                  const skill = skills.find((item) => item.name === name);
                  const Icon = skill.icon;

                  return (
                    <motion.button
                      key={name}
                      whileHover={{ x: 6 }}
                      onClick={() => setSelectedSkill(skill)}
                      className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left transition duration-300 ${
                        isDark
                          ? "border-white/[0.07] bg-white/[0.035] hover:border-violet-400/40 hover:bg-violet-500/[0.08]"
                          : "border-slate-200 bg-white/80 hover:border-violet-300 hover:bg-violet-50"
                      }`}
                    >
                      <div className="flex items-center gap-4">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-xl text-violet-500">
                          <Icon />
                        </div>

                        <div>
                          <p className={`text-sm font-semibold ${primaryText}`}>
                            {skill.name}
                          </p>

                          <p className={`mt-1 text-xs ${
                            isDark ? "text-gray-500" : "text-slate-500"
                          }`}>
                            {skill.category}
                          </p>
                        </div>

                      </div>

                      <FaArrowRight className={`text-sm transition group-hover:translate-x-1 ${
                        isDark
                          ? "text-gray-600 group-hover:text-cyan-300"
                          : "text-slate-400 group-hover:text-violet-600"
                      }`} />

                    </motion.button>
                  );
                })}

              </div>

              {/* Currently Exploring */}
              <div className={`mt-9 rounded-2xl border p-5 ${
                isDark
                  ? "border-cyan-400/15 bg-cyan-400/[0.04]"
                  : "border-cyan-200 bg-cyan-50"
              }`}>
                <p className="text-xs uppercase tracking-widest text-cyan-600">
                  Currently exploring
                </p>

                <p className={`mt-2 text-lg font-semibold ${primaryText}`}>
                  AI & Cloud Technologies
                </p>

                <p className={`mt-2 text-xs leading-6 ${secondaryText}`}>
                  Expanding my knowledge of artificial intelligence
                  and cloud computing.
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`rounded-[2rem] border p-6 transition-colors duration-500 md:p-8 ${
              isDark
                ? "border-white/10 bg-[#0e1321]/80"
                : "border-slate-200 bg-white shadow-lg shadow-slate-200/50"
            }`}
          >

            <div className="mb-7 flex items-center justify-between">

              <div>
                <p className={`text-xs uppercase tracking-[0.25em] ${
                  isDark ? "text-gray-500" : "text-slate-500"
                }`}>
                  TECHNOLOGY STACK
                </p>

                <h3 className={`mt-2 text-2xl font-bold ${primaryText}`}>
                  My capabilities
                </h3>
              </div>

              <span className={`rounded-full border px-4 py-2 text-xs ${
                isDark
                  ? "border-white/10 bg-white/[0.04] text-gray-400"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}>
                {filteredSkills.length} skills
              </span>

            </div>

            {/* Category Navigation */}
            <div className="mb-8 flex flex-wrap gap-2">

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/20"
                      : isDark
                        ? "border border-white/10 bg-white/[0.025] text-gray-400 hover:border-violet-400/40 hover:text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-400 hover:text-violet-600"
                  }`}
                >
                  {category}
                </button>
              ))}

            </div>

            {/* Skills Grid */}
            <motion.div
              layout
              className="grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">

                {filteredSkills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.button
                      layout
                      key={skill.name}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setSelectedSkill(skill)}
                      className={`group min-h-[145px] rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                        isDark
                          ? "border-white/[0.07] bg-white/[0.025] hover:border-cyan-400/30 hover:bg-gradient-to-br hover:from-violet-500/[0.09] hover:to-cyan-500/[0.04] hover:shadow-cyan-950/20"
                          : "border-slate-200 bg-slate-50 hover:border-cyan-300 hover:bg-gradient-to-br hover:from-violet-50 hover:to-cyan-50 hover:shadow-slate-200/60"
                      }`}
                    >
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-xl text-violet-500 transition duration-300 group-hover:scale-110 group-hover:text-cyan-600">
                        <Icon />
                      </div>

                      <h4 className={`text-sm font-semibold ${primaryText}`}>
                        {skill.name}
                      </h4>

                      <p className={`mt-2 text-[10px] font-medium ${getLevelColor(skill.level)}`}>
                        {skill.level}
                      </p>

                    </motion.button>
                  );
                })}

              </AnimatePresence>
            </motion.div>

            <p className={`mt-7 text-center text-xs ${
              isDark ? "text-gray-600" : "text-slate-500"
            }`}>
              Select a technology to explore its details.
            </p>

          </motion.div>

        </div>

        {/* Bottom Note */}
        <div className={`mt-8 flex flex-col justify-between gap-3 border-t pt-6 sm:flex-row sm:items-center ${
          isDark ? "border-white/10" : "border-slate-200"
        }`}>

          <p className={`text-xs ${secondaryText}`}>
            Always learning. Always building. Always improving.
          </p>

          <p className={`text-xs ${
            isDark ? "text-gray-600" : "text-slate-500"
          }`}>
            {skills.length} technologies & skills
          </p>

        </div>

      </div>

      {/* SKILL DETAILS MODAL */}
      <AnimatePresence>
        {selectedSkill && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
          >

            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
              className={`relative w-full max-w-md rounded-3xl border p-8 shadow-2xl transition-colors duration-300 ${
                isDark
                  ? "border-white/10 bg-[#111827] text-white"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >

              <button
                onClick={() => setSelectedSkill(null)}
                className={`absolute right-5 top-5 rounded-full border p-2 transition ${
                  isDark
                    ? "border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                    : "border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
                aria-label="Close"
              >
                <FaTimes />
              </button>

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-3xl text-violet-500">
                {(() => {
                  const Icon = selectedSkill.icon;
                  return <Icon />;
                })()}
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-600">
                {selectedSkill.category}
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                {selectedSkill.name}
              </h3>

              <p className={`mt-4 text-sm leading-7 ${
                isDark ? "text-gray-400" : "text-slate-600"
              }`}>
                {selectedSkill.description}
              </p>

              <div className={`mt-7 border-t pt-5 ${
                isDark ? "border-white/10" : "border-slate-200"
              }`}>
                <p className={`text-xs uppercase tracking-widest ${
                  isDark ? "text-gray-500" : "text-slate-500"
                }`}>
                  Current level
                </p>

                <p className={`mt-2 text-sm font-semibold ${getLevelColor(selectedSkill.level)}`}>
                  {selectedSkill.level}
                </p>
              </div>

              <button
                onClick={() => setSelectedSkill(null)}
                className="mt-7 w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-cyan-500"
              >
                Close
              </button>

            </motion.div>

          </motion.div>

        )}
      </AnimatePresence>

    </section>
  );
}

export default Skills;