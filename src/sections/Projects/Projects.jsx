import { useState } from "react";
import { motion } from "framer-motion";

import projects from "../../data/projects";
import ProjectModal from "../../components/ProjectModal/ProjectModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-24 transition-colors duration-500 bg-white  dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADING ================= */}

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-4 text-5xl font-bold text-center  text-cyan-400"
        >
          My Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-16 text-center text-gray-600  dark:text-gray-400"
        >
          Explore some of the projects I have built and the upcoming ideas
          I am currently planning to develop.
        </motion.p>


        {/* ================= PROJECT GRID ================= */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}

              initial={{
                opacity: 0,
                y: 60,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}

              viewport={{
                once: true,
              }}

              whileHover={{
                y: -10,
              }}

              className="overflow-hidden transition-all duration-500 bg-white border border-gray-200 shadow-lg  group rounded-2xl dark:border-cyan-500/20 dark:bg-slate-900 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10"
            >

              {/* ================= IMAGE ================= */}

              <div className="relative overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-56 transition-transform duration-700  group-hover:scale-110"
                />


                {/* Image Overlay */}

                <div
                  className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 opacity-0  bg-black/60 group-hover:opacity-100"
                >

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProject(project)
                    }
                    className="px-6 py-3 font-semibold text-white transition-all duration-300  rounded-xl bg-cyan-500 hover:bg-cyan-600 hover:scale-105"
                  >
                    View Details
                  </button>

                </div>


                {/* ================= STATUS BADGE ================= */}

                <div className="absolute top-4 left-4">

                  <span
                    className={`
                      px-3
                      py-1
                      text-xs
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

              <div className="p-6">

                {/* Project Number */}

                <p className="mb-2 text-sm font-semibold tracking-widest text-cyan-400">
                  PROJECT {String(project.id).padStart(2, "0")}
                </p>


                {/* Title */}

                <h3
                  className="mb-3 text-2xl font-bold text-gray-900  dark:text-white"
                >
                  {project.title}
                </h3>


                {/* Description */}

                <p
                  className="mb-5 leading-7 text-gray-600  dark:text-gray-400"
                >
                  {project.description}
                </p>


                {/* ================= TECH STACK ================= */}

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.slice(0, 5).map((tech) => (

                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full  bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300"
                    >
                      {tech}
                    </span>

                  ))}


                  {/* More Technologies */}

                  {project.tech.length > 5 && (

                    <span
                      className="px-3 py-1 text-sm text-gray-600 bg-gray-200 rounded-full  dark:bg-slate-700 dark:text-gray-300"
                    >
                      +{project.tech.length - 5} more
                    </span>

                  )}

                </div>


                {/* ================= VIEW DETAILS BUTTON ================= */}

                <button
                  type="button"
                  onClick={() =>
                    setSelectedProject(project)
                  }
                  className="
                    flex
                    items-center
                    justify-center
                    w-full
                    px-5
                    py-3
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    rounded-xl
                    bg-cyan-500

                    hover:bg-cyan-600
                    hover:-translate-y-0.5
                    hover:shadow-lg
                    hover:shadow-cyan-500/30
                  "
                >
                  View Details
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>


      {/* ================= PROJECT MODAL ================= */}

      <ProjectModal
        project={selectedProject}
        onClose={() =>
          setSelectedProject(null)
        }
      />

    </section>
  );
}

export default Projects;