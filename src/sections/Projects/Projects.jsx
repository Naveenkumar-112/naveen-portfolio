import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../../data/projects";
import ProjectModal from "../../components/ProjectModal/ProjectModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-24 transition-colors duration-300 bg-gray-100 bg-slate-950 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-5xl font-bold text-center text-cyan-400"
        >
          My Projects
        </motion.h2>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="group rounded-2xl overflow-hidden bg-slate-900 border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-500"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-56 transition duration-700 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition duration-500 opacity-0 bg-black/70 group-hover:opacity-100"
                >
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-6 py-3 font-semibold text-white rounded-xl bg-cyan-500 hover:bg-cyan-600"
                  >
                    View Details
                  </button>
                </div>

              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="mb-3 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mb-5 leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full bg-cyan-500/20 text-cyan-300"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* Buttons */}
                <div className="flex gap-4">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-white transition rounded-lg bg-cyan-500 hover:bg-cyan-600"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 transition border rounded-lg border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
}

export default Projects;