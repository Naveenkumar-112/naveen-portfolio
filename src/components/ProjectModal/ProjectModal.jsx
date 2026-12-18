import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaTimes,
  FaCheckCircle,
  FaGithub,
  FaExternalLinkAlt,
  FaRobot,
  FaSnowflake,
} from "react-icons/fa";

import useTheme from "../../hooks/useTheme";

function ProjectModal({ project, onClose }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // CLOSE MODAL USING ESCAPE KEY
  useEffect(() => {
    if (!project) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [project, onClose]);

  // PREVENT BACKGROUND SCROLL
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  const isInProgress = project?.status === "In Progress";
  const isUpcoming = project?.status === "Upcoming Project";

  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-slate-400" : "text-slate-600";

  const modalBackground = isDark
    ? "border-violet-400/20 bg-[#0B1020]"
    : "border-slate-200 bg-white";

  const getStatusStyle = () => {
    if (isInProgress) {
      return "border-yellow-400/30 bg-yellow-400/15 text-yellow-500";
    }

    if (isUpcoming) {
      return "border-blue-400/30 bg-blue-400/15 text-blue-500";
    }

    return "border-emerald-400/30 bg-emerald-400/15 text-emerald-500";
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* MODAL CONTAINER */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border shadow-2xl transition-colors duration-500 ${
              modalBackground
            } ${
              isDark
                ? "shadow-violet-500/10"
                : "shadow-black/20"
            }`}
          >
            {/* TOP GRADIENT */}

            <div className="absolute left-0 top-0 z-20 h-1 w-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400" />

            {/* CLOSE BUTTON */}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className={`absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border transition hover:rotate-90 hover:bg-red-500 hover:text-white ${
                isDark
                  ? "border-white/10 bg-black/60 text-white"
                  : "border-slate-200 bg-white/90 text-slate-700 shadow-md"
              }`}
            >
              <FaTimes />
            </button>

            {/* PROJECT IMAGE */}

            <div className="relative h-64 overflow-hidden md:h-80">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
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
                      className={`mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border text-5xl shadow-2xl ${
                        isDark
                          ? "border-white/10 bg-white/5 text-cyan-300"
                          : "border-violet-200 bg-white text-violet-500"
                      }`}
                    >
                      {project.title.includes("WinterShield") ? (
                        <FaSnowflake />
                      ) : (
                        <FaRobot />
                      )}
                    </div>

                    <h3
                      className={`mt-5 text-xl font-bold tracking-widest ${
                        isDark ? "text-violet-300" : "text-violet-600"
                      }`}
                    >
                      {project.title.includes("WinterShield")
                        ? "WINTERSHIELD AI"
                        : "SMARTDESK AI"}
                    </h3>
                  </div>
                </div>
              )}

              {/* IMAGE OVERLAY */}

              <div
                className={`absolute inset-0 ${
                  isDark
                    ? "bg-gradient-to-t from-[#0B1020] via-transparent to-black/20"
                    : "bg-gradient-to-t from-white/90 via-transparent to-black/10"
                }`}
              />

              {/* STATUS */}

              <div className="absolute bottom-6 left-6">
                <span
                  className={`rounded-full border px-5 py-2 text-sm font-bold backdrop-blur-md ${getStatusStyle()}`}
                >
                  {isInProgress
                    ? "● IN PROGRESS"
                    : isUpcoming
                    ? "UPCOMING PROJECT"
                    : "✓ COMPLETED"}
                </span>
              </div>
            </div>

            {/* MAIN CONTENT */}

            <div className="p-6 md:p-10">
              {/* PROJECT NUMBER */}

              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-violet-500">
                PROJECT {String(project.id).padStart(2, "0")}
              </p>

              {/* TITLE */}

              <h2 className="mb-5 text-3xl font-extrabold leading-tight md:text-4xl">
                <span
                  className={`bg-gradient-to-r ${
                    isDark
                      ? "from-white via-violet-200 to-cyan-300"
                      : "from-slate-900 via-violet-600 to-cyan-600"
                  } bg-clip-text text-transparent`}
                >
                  {project.title}
                </span>
              </h2>

              {/* PROJECT OVERVIEW */}

              <div className="mb-10">
                <h3 className={`mb-4 text-xl font-bold ${textPrimary}`}>
                  Project Overview
                </h3>

                <p className={`max-w-4xl text-sm leading-8 md:text-base ${textSecondary}`}>
                  {project.description}
                </p>
              </div>

              {/* TECHNOLOGIES */}

              {project.tech?.length > 0 && (
                <div className="mb-10">
                  <h3 className={`mb-5 text-xl font-bold ${textPrimary}`}>
                    Technologies Used
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                          isDark
                            ? "border-violet-400/20 bg-violet-500/10 text-violet-300 hover:border-violet-400/50 hover:bg-violet-500/20"
                            : "border-violet-200 bg-violet-50 text-violet-700 hover:border-violet-400 hover:bg-violet-100"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* FEATURES */}

              {project.features?.length > 0 && (
                <div className="mb-10">
                  <h3 className={`mb-5 text-xl font-bold ${textPrimary}`}>
                    Key Features
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: index * 0.04,
                        }}
                        className={`flex items-start gap-3 rounded-xl border p-4 transition ${
                          isDark
                            ? "border-white/5 bg-white/[0.03] hover:border-violet-400/30"
                            : "border-slate-200 bg-slate-50 hover:border-violet-300"
                        }`}
                      >
                        <FaCheckCircle className="mt-1 shrink-0 text-cyan-500" />

                        <span className={`text-sm leading-6 ${textSecondary}`}>
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* WHAT I LEARNED */}

              {project.learned?.length > 0 && (
                <div className="mb-10">
                  <h3 className={`mb-5 text-xl font-bold ${textPrimary}`}>
                    What I Learned
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.learned.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: index * 0.04,
                        }}
                        className={`flex items-start gap-3 rounded-xl border p-4 ${
                          isDark
                            ? "border-white/5 bg-white/[0.03]"
                            : "border-slate-200 bg-slate-50"
                        }`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-sm text-cyan-600">
                          ✓
                        </span>

                        <span className={`text-sm leading-6 ${textSecondary}`}>
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* IN PROGRESS MESSAGE */}

              {isInProgress && (
                <div
                  className={`mb-8 rounded-2xl border p-6 ${
                    isDark
                      ? "border-yellow-400/20 bg-yellow-400/[0.06]"
                      : "border-yellow-300 bg-yellow-50"
                  }`}
                >
                  <p className="font-bold text-yellow-600">
                    🚧 Project Currently In Progress
                  </p>

                  <p className={`mt-3 text-sm leading-7 ${textSecondary}`}>
                    This project is currently under development.
                    Its features and implementation are being refined.
                    More updates will be added as development progresses.
                  </p>
                </div>
              )}

              {/* UPCOMING MESSAGE */}

              {isUpcoming && (
                <div
                  className={`mb-8 rounded-2xl border p-6 ${
                    isDark
                      ? "border-blue-400/20 bg-blue-400/[0.06]"
                      : "border-blue-200 bg-blue-50"
                  }`}
                >
                  <p className="font-bold text-blue-600">
                    🚀 Upcoming Project
                  </p>

                  <p className={`mt-3 text-sm leading-7 ${textSecondary}`}>
                    This project is in the planning stage.
                    The listed features and technologies represent
                    the proposed direction and architecture.
                  </p>
                </div>
              )}

              {/* PROJECT LINKS */}

              {(project.github || project.demo) && (
                <div
                  className={`flex flex-wrap gap-4 border-t pt-7 ${
                    isDark ? "border-white/10" : "border-slate-200"
                  }`}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/20"
                    >
                      <FaGithub />
                      GitHub Repository
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 rounded-xl border px-6 py-3 font-semibold transition ${
                        isDark
                          ? "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 hover:text-cyan-600"
                      }`}
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;