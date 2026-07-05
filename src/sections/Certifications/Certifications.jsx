import { motion } from "framer-motion";
import { useState } from "react";
import { FaSearchPlus, FaTimes } from "react-icons/fa";
import certificates from "../../data/certificates";

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section
      id="certifications"
      className="px-6 py-24 transition-colors duration-500 bg-white dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-5xl font-bold text-center text-cyan-400"
        >
          Certifications
        </motion.h2>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {certificates.map((certificate, index) => (

            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="overflow-hidden bg-gray-100 border border-gray-300 shadow-lg  rounded-2xl dark:bg-slate-900 dark:border-slate-700"
            >

              {/* Image */}

              <div className="overflow-hidden">

                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="object-cover w-full transition duration-500 h-60 hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {certificate.title}
                </h3>

                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {certificate.issuer}
                </p>

                <button
                  onClick={() => setSelectedCertificate(certificate.image)}
                  className="flex items-center gap-2 px-5 py-3 mt-5 text-white transition bg-cyan-500 hover:bg-cyan-600 rounded-xl"
                >
                  <FaSearchPlus />
                  View Certificate
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Popup */}

      {selectedCertificate && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80"
          onClick={() => setSelectedCertificate(null)}
        >

          <button
            className="absolute text-4xl text-white top-8 right-8"
          >
            <FaTimes />
          </button>

          <img
            src={selectedCertificate}
            alt="Certificate"
            className="max-w-6xl max-h-[90vh] rounded-xl shadow-2xl"
          />

        </div>

      )}

    </section>
  );
}

export default Certifications;