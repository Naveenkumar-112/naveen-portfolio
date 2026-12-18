import { useState } from "react";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaRobot,
  FaSnowflake,
} from "react-icons/fa";

import projects from "../../data/projects";
import ProjectModal from "../../components/ProjectModal/ProjectModal";
import useTheme from "../../hooks/useTheme";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const { theme } = useTheme();
  const isDark = theme === "dark";

  const getProjectIcon = (title) => {
    if (title.includes("WinterShield")) return <FaSnowflake />;
    if (title.includes("SmartDesk")) return <FaRobot />;
    return <FaExternalLinkAlt />;
  };

  const cardStyle = isDark
    ? "border-white/10 bg-gradient-to-br from-slate-900 to-[#111827] hover:border-violet-400/40"
    : "border-slate-200 bg-white hover:border-violet-300";

  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="projects"
      className={`relative min-h-screen overflow-hidden px-6 py-28 transition-colors duration-500 ${
        isDark
          ? "bg-[#080B16] text-white"
          : "bg-[#F8F9FF] text-slate-900"
      }`}
    >
      {/* BACKGROUND GLOW */}

      <div
        className={`absolute left-0 top-20 h-80 w-80 rounded-full blur-[130px] ${
          isDark ? "bg-violet-600/10" : "bg-violet-400/15"
        }`}
      />

      <div
        className={`absolute bottom-10 right-0 h-80 w-80 rounded-full blur-[130px] ${
          isDark ? "bg-cyan-600/10" : "bg-cyan-400/15"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
            My Creative Work
          </p>

          <h2 className={`text-4xl font-extrabold md:text-6xl ${textPrimary}`}>
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className={`mx-auto mt-6 max-w-2xl leading-8 ${textSecondary}`}>
            A collection of my projects exploring software development,
            Artificial Intelligence, Generative AI and user-focused design.
          </p>

          <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
        </motion.div>

        {/* PROJECT GRID */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const isInProgress = project.status === "In Progress";
            const isUpcoming = project.status === "Upcoming Project";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className={`group overflow-hidden rounded-3xl border shadow-xl transition-all duration-500 ${
                  cardStyle
                } ${
                  isDark
                    ? "hover:shadow-violet-500/10"
                    : "shadow-slate-200/60 hover:shadow-xl hover:shadow-violet-500/10"
                }`}
              >

                {/* PROJECT IMAGE */}

                <div className="relative h-56 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center ${
                        isDark
                          ? "bg-gradient-to-br from-violet-950 via-slate-900 to-cyan-950"
                          : "bg-gradient-to-br from-violet-100 via-slate-100 to-cyan-100"
                      }`}
                    >
                      <div className="text-center">
                        <div
                          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border text-4xl shadow-xl ${
                            isDark
                              ? "border-white/10 bg-white/5 text-cyan-300"
                              : "border-violet-200 bg-white text-violet-500"
                          }`}
                        >
                          {getProjectIcon(project.title)}
                        </div>

                        <p
                          className={`mt-4 text-sm font-bold tracking-[0.2em] ${
                            isDark ? "text-violet-300" : "text-violet-600"
                          }`}
                        >
                          {project.title.includes("WinterShield")
                            ? "WINTERSHIELD AI"
                            : "SMARTDESK AI"}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* IMAGE GRADIENT */}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/20" />

                  {/* STATUS BADGE */}

                  <div className="absolute left-4 top-4">
                    <span
                      className={`rounded-full border px-4 py-2 text-xs font-bold backdrop-blur-md ${
                        isInProgress
                          ? "border-yellow-400/30 bg-yellow-400/15 text-yellow-500"
                          : isUpcoming
                          ? "border-blue-400/30 bg-blue-400/15 text-blue-500"
                          : "border-emerald-400/30 bg-emerald-400/15 text-emerald-500"
                      }`}
                    >
                      {isInProgress
                        ? "● IN PROGRESS"
                        : isUpcoming
                        ? "UPCOMING"
                        : "✓ COMPLETED"}
                    </span>
                  </div>

                  {/* HOVER OVERLAY */}

                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-violet-500"
                    >
                      Explore Project
                    </button>
                  </div>
                </div>

                {/* PROJECT CONTENT */}

                <div className="p-7">

                  {/* PROJECT NUMBER */}

                  <p className="mb-3 text-xs font-bold tracking-[0.2em] text-violet-500">
                    PROJECT {String(project.id).padStart(2, "0")}
                  </p>

                  {/* PROJECT TITLE */}

                  <h3
                    className={`mb-4 text-2xl font-bold transition-colors group-hover:text-violet-500 ${textPrimary}`}
                  >
                    {project.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className={`mb-6 min-h-20 text-sm leading-7 ${textSecondary}`}>
                    {project.description}
                  </p>

                  {/* TECHNOLOGY BADGES */}

                  <div className="mb-7 flex flex-wrap gap-2">
                    {project.tech?.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                          isDark
                            ? "border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-400/40 hover:text-violet-300"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-300 hover:text-violet-600"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}

                    {project.tech?.length > 5 && (
                      <span
                        className={`rounded-lg px-3 py-2 text-xs ${
                          isDark
                            ? "bg-slate-800 text-slate-400"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        +{project.tech.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-blue-500"
                    >
                      View Details
                      <FaExternalLinkAlt />
                    </button>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className={`flex items-center justify-center rounded-xl border px-4 text-lg transition ${
                          isDark
                            ? "border-white/10 bg-white/5 text-slate-300 hover:border-violet-400 hover:text-violet-300"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-400 hover:text-violet-600"
                        }`}
                      >
                        <FaGithub />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`mt-16 text-center text-sm ${textSecondary}`}
        >
          Always learning, building and turning ideas into reality.
        </motion.p>
      </div>

      {/* PROJECT DETAILS MODAL */}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;