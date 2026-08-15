import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCheckCircle } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>

      {project && (

        <motion.div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            px-4
            py-8
            bg-black/70
            backdrop-blur-sm
          "

          initial={{
            opacity: 0,
          }}

          animate={{
            opacity: 1,
          }}

          exit={{
            opacity: 0,
          }}

          onClick={onClose}
        >

          {/* ================= MODAL ================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
              y: 40,
            }}

            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              scale: 0.85,
              y: 40,
            }}

            transition={{
              duration: 0.3,
            }}

            onClick={(e) =>
              e.stopPropagation()
            }

            className="
              relative
              w-full
              max-w-4xl
              max-h-[90vh]
              overflow-y-auto
              rounded-3xl
              border
              border-cyan-400/30
              bg-white
              shadow-2xl
              shadow-cyan-500/10

              dark:bg-slate-900
            "
          >

            {/* ================= CLOSE BUTTON ================= */}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute z-20 flex items-center justify-center w-10 h-10 text-xl text-white transition rounded-full  top-4 right-4 bg-black/50 hover:bg-red-500"
            >
              <FaTimes />
            </button>


            {/* ================= PROJECT IMAGE ================= */}

            <div className="relative">

              <img
                src={project.image}
                alt={project.title}
                className="object-cover w-full h-64  md:h-80"
              />

              {/* Status */}

              <div className="absolute bottom-4 left-6">

                <span
                  className={`
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    rounded-full
                    backdrop-blur-md

                    ${
                      project.status === "Upcoming Project"
                        ? "bg-yellow-400/90 text-yellow-950"
                        : "bg-green-400/90 text-green-950"
                    }
                  `}
                >
                  {project.status === "Upcoming Project"
                    ? "🚀 Upcoming Project"
                    : "✓ Completed"}
                </span>

              </div>

            </div>


            {/* ================= CONTENT ================= */}

            <div className="p-6 md:p-8">

              {/* Project Number */}

              <p className="mb-2 text-sm font-semibold tracking-widest text-cyan-400">
                PROJECT {String(project.id).padStart(2, "0")}
              </p>


              {/* Title */}

              <h2
                className="mb-4 text-3xl font-bold text-gray-900  md:text-4xl dark:text-white"
              >
                {project.title}
              </h2>


              {/* ================= OVERVIEW ================= */}

              <div className="mb-8">

                <h3
                  className="mb-3 text-xl font-bold text-gray-900  dark:text-white"
                >
                  Project Overview
                </h3>

                <p
                  className="leading-8 text-gray-600  dark:text-gray-300"
                >
                  {project.description}
                </p>

              </div>


              {/* ================= TECHNOLOGIES ================= */}

              <div className="mb-8">

                <h3
                  className="mb-4 text-xl font-bold text-gray-900  dark:text-white"
                >
                  Technologies Used
                </h3>

                <div className="flex flex-wrap gap-3">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="px-4 py-2 text-sm font-medium rounded-full  bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>


              {/* ================= FEATURES ================= */}

              <div className="mb-8">

                <h3
                  className="mb-4 text-xl font-bold text-gray-900  dark:text-white"
                >
                  Key Features
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">

                  {project.features?.map(
                    (feature, index) => (

                      <motion.div
                        key={feature}

                        initial={{
                          opacity: 0,
                          x: -15,
                        }}

                        animate={{
                          opacity: 1,
                          x: 0,
                        }}

                        transition={{
                          duration: 0.3,
                          delay: index * 0.04,
                        }}

                        className="flex items-start gap-3 p-3 text-gray-700 bg-gray-100  rounded-xl dark:bg-slate-800 dark:text-gray-300"
                      >

                        <FaCheckCircle
                          className="flex-shrink-0 mt-1  text-cyan-400"
                        />

                        <span className="text-sm leading-6">
                          {feature}
                        </span>

                      </motion.div>

                    )
                  )}

                </div>

              </div>


              {/* ================= WHAT I LEARNED ================= */}

              <div>

                <h3
                  className="mb-4 text-xl font-bold text-gray-900  dark:text-white"
                >
                  What I Learned
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">

                  {project.learned?.map(
                    (item, index) => (

                      <motion.div
                        key={item}

                        initial={{
                          opacity: 0,
                          x: -15,
                        }}

                        animate={{
                          opacity: 1,
                          x: 0,
                        }}

                        transition={{
                          duration: 0.3,
                          delay: index * 0.04,
                        }}

                        className="flex items-start gap-3 p-3 text-gray-700 bg-gray-100  rounded-xl dark:bg-slate-800 dark:text-gray-300"
                      >

                        <span
                          className="flex items-center justify-center flex-shrink-0 w-6 h-6 text-sm rounded-full  bg-cyan-400/20 text-cyan-400"
                        >
                          ✓
                        </span>

                        <span className="text-sm leading-6">
                          {item}
                        </span>

                      </motion.div>

                    )
                  )}

                </div>

              </div>


              {/* ================= UPCOMING PROJECT MESSAGE ================= */}

              {project.status === "Upcoming Project" && (

                <div
                  className="p-5 mt-8 border  rounded-2xl border-yellow-400/30 bg-yellow-400/10"
                >

                  <p
                    className="font-semibold text-yellow-600  dark:text-yellow-400"
                  >
                    🚀 This project is currently in the planning/development
                    stage.
                  </p>

                  <p
                    className="mt-2 text-sm leading-6 text-gray-600  dark:text-gray-400"
                  >
                    The features and technologies shown here represent the
                    planned architecture and direction of the project.
                  </p>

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