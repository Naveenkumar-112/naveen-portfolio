import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
} from "react-icons/si";

const skills = [
  {
    name: "Java",
    icon: <FaJava className="text-5xl text-orange-500" />,
    level: "90%",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot className="text-5xl text-green-500" />,
    level: "85%",
  },
  {
    name: "React",
    icon: <FaReact className="text-5xl text-sky-500" />,
    level: "85%",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-5xl text-yellow-400" />,
    level: "85%",
  },
  {
    name: "HTML",
    icon: <FaHtml5 className="text-5xl text-orange-600" />,
    level: "95%",
  },
  {
    name: "CSS",
    icon: <FaCss3Alt className="text-5xl text-blue-500" />,
    level: "90%",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-5xl text-cyan-400" />,
    level: "85%",
  },
  {
    name: "MySQL",
    icon: <SiMysql className="text-5xl text-blue-700" />,
    level: "80%",
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-5xl text-orange-500" />,
    level: "80%",
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-5xl" />,
    level: "85%",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen px-6 py-20 transition-colors duration-500 bg-white dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-5xl font-bold text-center text-cyan-400"
        >
          My Skills
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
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
              className="p-6 transition-all duration-300 bg-gray-100 border border-gray-200 shadow-lg  rounded-2xl dark:bg-slate-800 dark:border-slate-700 hover:border-cyan-400 hover:shadow-cyan-400/20"
            >

              <div className="flex justify-center mb-5">
                {skill.icon}
              </div>

              <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white">
                {skill.name}
              </h3>

              <p className="mt-2 font-semibold text-center text-cyan-400">
                {skill.level}
              </p>

              {/* Progress Bar */}

              <div className="w-full h-2 mt-5 bg-gray-300 rounded-full dark:bg-slate-700">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-2 rounded-full bg-cyan-400"
                />

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;