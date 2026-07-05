import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden border rounded-2xl bg-slate-900 border-cyan-500/20"
      >

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute text-2xl text-white top-4 right-4 hover:text-red-400"
        >
          <FaTimes />
        </button>

        {/* Project Image */}
        <img
          src={project.image}
          alt={project.title}
          className="object-cover w-full h-72"
        />

        <div className="p-8">

          <h2 className="mb-4 text-4xl font-bold text-cyan-400">
            {project.title}
          </h2>

          <p className="leading-8 text-gray-300">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3 mt-8">

            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300"
              >
                {tech}
              </span>
            ))}

          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 text-white rounded-lg bg-cyan-500 hover:bg-cyan-600"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 border rounded-lg border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>

          </div>

        </div>

      </motion.div>
    </div>
  );
}

export default ProjectModal;