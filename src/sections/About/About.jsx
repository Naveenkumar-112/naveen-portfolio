import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaLightbulb,
  FaRocket,
  FaCode,
  FaBrain,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaAward,
} from "react-icons/fa";

import useTheme from "../../hooks/useTheme";

const highlights = [
  {
    icon: <FaGraduationCap />,
    value: "2027",
    label: "Graduation Year",
  },
  {
    icon: <FaAward />,
    value: "8.07",
    label: "Current CGPA",
  },
  {
    icon: <FaLaptopCode />,
    value: "AI + Dev",
    label: "Career Interest",
  },
];

const technologies = [
  "Java",
  "Python",
  "JavaScript",
  "React.js",
  "HTML & CSS",
  "MySQL",
  "MongoDB",
  "Machine Learning",
  "Generative AI",
  "Figma",
];

function About() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const cardStyle = isDark
    ? "bg-white/[0.04] border-white/10 hover:border-violet-500/40"
    : "bg-white border-slate-200 hover:border-violet-300 shadow-sm";

  const primaryText = isDark ? "text-white" : "text-slate-900";
  const secondaryText = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="about"
      className={`relative py-28 overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-[#0B1020]" : "bg-[#F1F4FC]"
      }`}
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-bold tracking-[0.25em] uppercase text-violet-500 mb-4">
            Get to know me
          </p>

          <h2
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight ${primaryText}`}
          >
            Curious mind.
            <br />
            <span className="bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Creative developer.
            </span>
          </h2>

          <p className={`mt-6 max-w-2xl text-lg leading-8 ${secondaryText}`}>
            A little about my background, technical journey and the things
            that motivate me to build better digital experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >

            {/* About Text */}
            <div className={`rounded-3xl border p-7 sm:p-9 transition-all duration-300 ${cardStyle}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/15 text-violet-500 flex items-center justify-center text-xl">
                  <FaLightbulb />
                </div>

                <h3 className={`text-2xl font-bold ${primaryText}`}>
                  Who I Am
                </h3>
              </div>

              <div className={`space-y-5 leading-8 ${secondaryText}`}>
                <p>
                  I'm a final-year Computer Science and Engineering student
                  at Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala
                  Engineering College, Chennai, with a strong interest in
                  Artificial Intelligence and Software Development.
                </p>

                <p>
                  I enjoy turning ideas into practical applications using
                  programming, problem-solving and modern technologies.
                  My technical interests include Java development,
                  Python, AI, Machine Learning and Generative AI.
                </p>

                <p>
                  I'm also interested in UI/UX design, where I explore
                  user-friendly layouts, visual hierarchy and meaningful
                  digital experiences.
                </p>

                <p>
                  My goal is to continuously improve my technical skills
                  and grow into an AI Engineer who builds useful,
                  intelligent and impactful solutions.
                </p>
              </div>
            </div>

            {/* Technologies */}
            <div className={`rounded-3xl border p-7 sm:p-9 ${cardStyle}`}>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/15 text-blue-500 flex items-center justify-center text-xl">
                  <FaCode />
                </div>

                <div>
                  <h3 className={`text-xl font-bold ${primaryText}`}>
                    Technologies & Interests
                  </h3>

                  <p className={`text-sm mt-1 ${secondaryText}`}>
                    Tools and concepts I work with
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04 }}
                    className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 hover:-translate-y-1 ${
                      isDark
                        ? "bg-white/5 border-white/10 text-slate-300 hover:border-violet-500/50"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-violet-300"
                    }`}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-8"
          >

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-3">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl border p-4 text-center ${cardStyle}`}
                >
                  <div className="text-xl text-violet-500 flex justify-center mb-3">
                    {item.icon}
                  </div>

                  <h3 className={`text-xl sm:text-2xl font-extrabold ${primaryText}`}>
                    {item.value}
                  </h3>

                  <p className={`text-xs mt-2 leading-5 ${secondaryText}`}>
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <div className={`rounded-3xl border p-7 ${cardStyle}`}>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-500 flex items-center justify-center text-xl">
                  <FaGraduationCap />
                </div>

                <h3 className={`text-xl font-bold ${primaryText}`}>
                  Education
                </h3>
              </div>

              <div className="relative pl-7 border-l-2 border-violet-500/30">

                <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-violet-500" />

                <p className="text-sm font-semibold text-violet-500 mb-2">
                  2023 – 2027
                </p>

                <h4 className={`text-lg font-bold ${primaryText}`}>
                  B.E. Computer Science and Engineering
                </h4>

                <p className={`text-sm mt-3 leading-6 ${secondaryText}`}>
                  Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala
                  Engineering College
                </p>

                <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 text-green-600 text-sm font-semibold">
                  <FaCheckCircle />
                  CGPA: 8.07
                </div>
              </div>
            </div>

            {/* Internship */}
            <div className={`rounded-3xl border p-7 ${cardStyle}`}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/15 text-blue-500 flex items-center justify-center text-xl">
                  <FaLaptopCode />
                </div>

                <h3 className={`text-xl font-bold ${primaryText}`}>
                  Internship Experience
                </h3>
              </div>

              <p className="text-violet-500 text-sm font-semibold">
                June 2025
              </p>

              <h4 className={`text-lg font-bold mt-2 ${primaryText}`}>
                Python with AI & Machine Learning Intern
              </h4>

              <p className={`text-sm mt-3 leading-6 ${secondaryText}`}>
                National Small Industries Corporation (NSIC),
                Guindy, Chennai.
              </p>
            </div>

            {/* Learning Mindset */}
            <div className="relative overflow-hidden rounded-3xl p-7 bg-gradient-to-br from-violet-600 via-blue-600 to-indigo-700 text-white">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />

              <div className="relative z-10">
                <FaRocket className="text-3xl mb-5" />

                <h3 className="text-2xl font-bold mb-3">
                  Always Learning
                </h3>

                <p className="text-sm text-white/80 leading-7">
                  Exploring new technologies, improving my problem-solving
                  abilities and building projects that turn knowledge
                  into practical experience.
                </p>

                <div className="flex items-center gap-2 mt-6 text-sm font-semibold">
                  <FaMapMarkerAlt />
                  Chennai, India
                </div>

                <div className="flex items-center gap-2 mt-2 text-sm font-semibold">
                  <FaCalendarAlt />
                  Graduating in 2027
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;