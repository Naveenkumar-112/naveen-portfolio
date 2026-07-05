import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import experience from "../../data/experience";

function Experience() {
  return (
    <section
      id="experience"
      className="px-6 py-24 transition-colors duration-500 bg-white dark:bg-slate-900"
    >
      <div className="max-w-5xl mx-auto">

        <SectionTitle
          subtitle="Journey"
          title="My Learning Timeline"
        />

        <div className="relative ml-4 border-l-4 border-cyan-400">

          {experience.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="relative pl-10 mb-12"
            >

              {/* Timeline Dot */}

              <div className="absolute -left-[14px] top-2 w-6 h-6 rounded-full bg-cyan-400 border-4 border-white dark:border-slate-900 shadow-lg shadow-cyan-400/40"></div>

              {/* Card */}

              <div className="p-6 transition-all duration-300 bg-gray-100 border border-gray-300  rounded-2xl dark:bg-slate-800 dark:border-slate-700 hover:shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2">

                <p className="text-lg font-bold text-cyan-400">
                  {item.year}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;