import { motion } from "framer-motion";

import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

import SectionTitle from "../../components/SectionTitle/SectionTitle";
import useTheme from "../../hooks/useTheme";
import experience from "../../data/experience";

function Experience() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const primaryText = isDark ? "text-white" : "text-slate-900";
  const secondaryText = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="experience"
      className={`relative overflow-hidden px-6 py-28 transition-colors duration-500 ${
        isDark ? "bg-[#080B16] text-white" : "bg-[#F8F9FF] text-slate-900"
      }`}
    >
      {/* Background Effects */}
      <div
        className={`absolute left-0 top-20 h-72 w-72 rounded-full blur-[120px] ${
          isDark ? "bg-violet-600/10" : "bg-violet-400/20"
        }`}
      />

      <div
        className={`absolute bottom-10 right-0 h-72 w-72 rounded-full blur-[120px] ${
          isDark ? "bg-blue-600/10" : "bg-blue-400/20"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section Heading */}
        <SectionTitle
          subtitle="My Professional Journey"
          title="Experience"
        />

        <p className={`mx-auto mb-16 max-w-2xl text-center leading-8 ${secondaryText}`}>
          My practical experience through internships,
          technical learning and working with real-world
          technologies.
        </p>

        {/* Experience Cards */}
        <div className="space-y-10">
          {experience.map((item, index) => (

            <motion.div
              key={item.id ?? index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative mx-auto max-w-4xl"
            >

              {/* Experience Card */}
              <div
                className={`group relative overflow-hidden rounded-3xl border p-7 shadow-2xl transition-all duration-500 hover:-translate-y-2 md:p-10 ${
                  isDark
                    ? "border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/60 hover:border-violet-500/40"
                    : "border-slate-200 bg-white hover:border-violet-300 shadow-slate-200/60"
                }`}
              >

                {/* Top Gradient */}
                <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400" />

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                  <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-bold tracking-widest text-violet-500">
                    {item.category}
                  </span>

                  <span className={`flex items-center gap-2 text-sm font-medium ${secondaryText}`}>
                    <FaCalendarAlt className="text-violet-500" />
                    {item.year}
                  </span>

                </div>

                {/* Main Content */}
                <div className="flex flex-col gap-7 md:flex-row">

                  {/* Icon */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-3xl text-violet-500">
                    <FaBriefcase />
                  </div>

                  <div className="flex-1">

                    {/* Job Title */}
                    <h3 className={`text-2xl font-bold leading-snug md:text-3xl ${primaryText}`}>
                      {item.title}
                    </h3>

                    {/* Organization */}
                    <p className="mt-3 text-lg font-semibold text-violet-500">
                      {item.organization}
                    </p>

                    {/* Location */}
                    <p className={`mt-2 flex items-center gap-2 text-sm ${secondaryText}`}>
                      <FaMapMarkerAlt className="text-violet-500" />
                      {item.location}
                    </p>

                    {/* Description */}
                    <p className={`mt-6 leading-8 ${secondaryText}`}>
                      {item.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mt-8">

                      <h4 className={`mb-5 font-semibold ${primaryText}`}>
                        Key Responsibilities & Learning
                      </h4>

                      <div className="space-y-4">

                        {item.responsibilities?.map((task, i) => (

                          <div
                            key={i}
                            className="flex items-start gap-3"
                          >
                            <FaCheckCircle className="mt-1 shrink-0 text-violet-500" />

                            <p className={`text-sm leading-7 ${secondaryText}`}>
                              {task}
                            </p>

                          </div>

                        ))}

                      </div>

                    </div>

                    {/* Technologies */}
                    <div className="mt-9">

                      <h4 className={`mb-4 text-sm font-semibold uppercase tracking-wider ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}>
                        Technologies & Skills
                      </h4>

                      <div className="flex flex-wrap gap-3">

                        {item.technologies?.map((tech) => (

                          <span
                            key={tech}
                            className={`rounded-lg border px-4 py-2 text-xs font-medium transition-all duration-300 hover:-translate-y-1 ${
                              isDark
                                ? "border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-400/40 hover:text-violet-300"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-300 hover:text-violet-600"
                            }`}
                          >
                            {tech}
                          </span>

                        ))}

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;