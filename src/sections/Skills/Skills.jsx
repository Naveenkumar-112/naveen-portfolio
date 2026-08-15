import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaTimes,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiJavascript,
  SiMysql,
} from "react-icons/si";

const skills = [
  {
    name: "Java",
    icon: <FaJava className="text-5xl text-orange-500" />,
    level: "90%",
    category: "Programming Language",
    learned: [
      "Object-Oriented Programming",
      "Classes & Objects",
      "Inheritance",
      "Polymorphism",
      "Encapsulation",
      "Abstraction",
      "Collections Framework",
      "Exception Handling",
      "File Handling",
      "Basic Multithreading",
    ],
  },

  {
    name: "Spring Boot",
    icon: <SiSpringboot className="text-5xl text-green-500" />,
    level: "70%",
    category: "Backend Development",
    learned: [
      "Spring Boot Fundamentals",
      "REST API Development",
      "Spring MVC",
      "Dependency Injection",
      "CRUD Operations",
      "Spring Data JPA",
      "Entity & Repository",
      "Controller & Service Layers",
      "Basic API Integration",
    ],
  },

  {
    name: "JavaScript",
    icon: <SiJavascript className="text-5xl text-yellow-400" />,
    level: "75%",
    category: "Programming Language",
    learned: [
      "Variables & Data Types",
      "Functions",
      "Arrays & Objects",
      "Array Methods",
      "ES6+ Features",
      "DOM Manipulation",
      "Events",
      "Promises",
      "Async / Await",
      "JSON & API Handling",
    ],
  },

  {
    name: "HTML & CSS",
    icon: (
      <div className="flex gap-2">
        <FaHtml5 className="text-5xl text-orange-600" />
        <FaCss3Alt className="text-5xl text-blue-500" />
      </div>
    ),
    level: "90%",
    category: "Web Development",
    learned: [
      "Semantic HTML",
      "Forms & Input Elements",
      "Tables & Lists",
      "CSS Selectors",
      "Flexbox",
      "CSS Grid",
      "Responsive Design",
      "Media Queries",
      "Transitions & Animations",
      "Modern Web Layouts",
    ],
  },

  {
    name: "MySQL",
    icon: <SiMysql className="text-5xl text-blue-700" />,
    level: "80%",
    category: "Database",
    learned: [
      "Database Creation",
      "Tables & Relationships",
      "CRUD Operations",
      "Primary & Foreign Keys",
      "SQL Queries",
      "Joins",
      "Aggregate Functions",
      "GROUP BY & ORDER BY",
      "Constraints",
      "Basic Database Design",
    ],
  },

  {
    name: "Git & GitHub",
    icon: (
      <div className="flex gap-2">
        <FaGitAlt className="text-5xl text-orange-500" />
        <FaGithub className="text-5xl text-gray-800 dark:text-white" />
      </div>
    ),
    level: "85%",
    category: "Version Control",
    learned: [
      "Git Initialization",
      "Clone & Pull",
      "Commit Changes",
      "Push & Pull",
      "Branches",
      "Merging",
      "Remote Repositories",
      "GitHub Repository Management",
      "Version Control",
      "Project Deployment Workflow",
    ],
  },
];

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section
      id="skills"
      className="min-h-screen px-6 py-20 transition-colors duration-500 bg-white dark:bg-slate-950"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-5xl font-bold text-center text-cyan-400"
        >
          My Skills
        </motion.h2>

        <p className="max-w-2xl mx-auto mb-16 text-center text-gray-600 dark:text-gray-400">
          Click on a technology to explore what I have learned and worked with.
        </p>

        {/* Skills Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {skills.map((skill, index) => (
            <motion.button
              key={skill.name}
              type="button"
              onClick={() => setSelectedSkill(skill)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              whileTap={{ scale: 0.97 }}
              className="p-6 text-left transition-all duration-300 bg-gray-100 border border-gray-200 shadow-lg cursor-pointer rounded-2xl dark:bg-slate-800 dark:border-slate-700 hover:border-cyan-400 hover:shadow-cyan-400/20"
            >

              {/* Icon */}
              <div className="flex items-center justify-center h-16 mb-5">
                {skill.icon}
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white">
                {skill.name}
              </h3>

              {/* Category */}
              <p className="mt-2 text-sm text-center text-gray-500 dark:text-gray-400">
                {skill.category}
              </p>

              {/* Percentage */}
              <p className="mt-3 font-semibold text-center text-cyan-400">
                {skill.level}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-2 mt-4 bg-gray-300 rounded-full dark:bg-slate-700">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    delay: index * 0.1,
                  }}
                  className="h-2 rounded-full bg-cyan-400"
                />
              </div>

              {/* Click Hint */}
              <p className="mt-4 text-xs font-medium text-center text-cyan-400">
                Click to view details →
              </p>

            </motion.button>
          ))}

        </div>
      </div>

      {/* ================= SKILL MODAL ================= */}

      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative
                w-full
                max-w-2xl
                max-h-[90vh]
                overflow-y-auto
                rounded-3xl
                border
                border-cyan-400/30
                bg-white
                dark:bg-slate-900
                shadow-2xl
                shadow-cyan-500/10
              "
            >

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="absolute z-10 p-2 text-xl text-gray-500 transition rounded-full top-5 right-5 dark:text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-slate-800"
                aria-label="Close"
              >
                <FaTimes />
              </button>

              {/* Modal Header */}
              <div className="p-8 text-center border-b border-gray-200 dark:border-slate-700">

                <div className="flex justify-center mb-5">
                  {selectedSkill.icon}
                </div>

                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {selectedSkill.name}
                </h3>

                <p className="mt-2 text-cyan-400">
                  {selectedSkill.category}
                </p>

                {/* Skill Level */}
                <div className="max-w-md mx-auto mt-6">

                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      Skill Level
                    </span>

                    <span className="font-semibold text-cyan-400">
                      {selectedSkill.level}
                    </span>
                  </div>

                  <div className="w-full h-3 bg-gray-200 rounded-full dark:bg-slate-700">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: selectedSkill.level }}
                      transition={{ duration: 1 }}
                      className="h-3 rounded-full bg-cyan-400"
                    />
                  </div>

                </div>
              </div>

              {/* What I've Learned */}
              <div className="p-8">

                <h4 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                  What I've Learned
                </h4>

                <div className="grid gap-3 sm:grid-cols-2">

                  {selectedSkill.learned.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.05,
                      }}
                      className="flex items-center gap-3 p-3 text-gray-700 bg-gray-100 rounded-xl dark:bg-slate-800 dark:text-gray-300"
                    >
                      <span className="flex items-center justify-center w-6 h-6 text-sm rounded-full bg-cyan-400/20 text-cyan-400">
                        ✓
                      </span>

                      <span className="text-sm">
                        {item}
                      </span>
                    </motion.div>
                  ))}

                </div>

              </div>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default Skills;