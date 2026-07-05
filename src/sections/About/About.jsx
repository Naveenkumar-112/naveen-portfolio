import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-6
      dark:bg-slate-900 bg-gray-50
      dark:text-white text-black"
    >
      <div className="max-w-7xl mx-auto">

        <SectionTitle subtitle="Who Am I" title="About Me" />

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Java Full Stack Developer
            </h3>

            <p className="mb-6 dark:text-gray-300 text-gray-700">
              Passionate developer building modern apps.
            </p>

            <p className="dark:text-gray-400 text-gray-600">
              I enjoy learning and building scalable systems.
            </p>
          </motion.div>

          {/* RIGHT */}
          <div className="grid grid-cols-2 gap-6">

            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-800">
              <h4 className="text-cyan-400 text-2xl font-bold">10+</h4>
              <p>Technologies</p>
            </div>

            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-800">
              <h4 className="text-cyan-400 text-2xl font-bold">3+</h4>
              <p>Projects</p>
            </div>

            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-800">
              <h4 className="text-cyan-400 text-2xl font-bold">2027</h4>
              <p>Graduate</p>
            </div>

            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-800">
              <h4 className="text-cyan-400 text-2xl font-bold">100%</h4>
              <p>Passion</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;