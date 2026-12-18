import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaAward,
  FaSearchPlus,
  FaTimes,
  FaExternalLinkAlt,
  FaCalendarAlt,
  FaCertificate,
} from "react-icons/fa";

import useTheme from "../../hooks/useTheme";
import certificates from "../../data/certificates";

function Certifications() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Close popup using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling when popup is open
  useEffect(() => {
    document.body.style.overflow = selectedCertificate ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedCertificate]);

  const primaryText = isDark ? "text-white" : "text-slate-900";
  const secondaryText = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="certifications"
      className={`relative overflow-hidden px-6 py-24 transition-colors duration-500 ${
        isDark
          ? "bg-[#080B16] text-white"
          : "bg-[#F8F9FF] text-slate-900"
      }`}
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute left-[-150px] top-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-[-150px] h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className={`mb-5 inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium ${
            isDark
              ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
              : "border-cyan-200 bg-cyan-50 text-cyan-700"
          }`}>
            <FaAward />
            Learning & Achievements
          </div>

          <h2 className={`text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl ${primaryText}`}>
            My{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <p className={`mx-auto mt-5 max-w-2xl text-base leading-7 sm:text-lg ${secondaryText}`}>
            Professional certifications and learning achievements that
            represent my continuous journey in technology and development.
          </p>

          <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
        </motion.div>

        {/* Certificate Count */}
        <div className="mb-8 flex items-center justify-between gap-4">

          <div>
            <p className={`text-sm font-medium ${secondaryText}`}>
              My learning journey
            </p>

            <h3 className={`mt-1 text-xl font-bold ${primaryText}`}>
              Certificates & Achievements
            </h3>
          </div>

          <div className={`flex items-center gap-2 rounded-full border px-4 py-2 ${
            isDark
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white shadow-sm"
          }`}>
            <FaCertificate className="text-cyan-500" />

            <span className={`text-sm font-semibold ${primaryText}`}>
              {certificates.length} Certificates
            </span>
          </div>

        </div>

        {/* Certificate Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {certificates.map((certificate, index) => (

            <motion.article
              key={certificate.id || index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -10 }}
              className={`group relative overflow-hidden rounded-3xl border shadow-xl transition-all duration-300 ${
                isDark
                  ? "border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.02] shadow-black/20 hover:border-cyan-400/40"
                  : "border-slate-200 bg-white shadow-slate-200/60 hover:border-cyan-300 hover:shadow-cyan-100"
              }`}
            >

              {/* Top Gradient */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-70 transition-opacity group-hover:opacity-100" />

              {/* Certificate Image */}
              <div
                className={`relative m-3 flex h-56 cursor-pointer items-center justify-center overflow-hidden rounded-2xl ${
                  isDark ? "bg-slate-900" : "bg-slate-100"
                }`}
                onClick={() => setSelectedCertificate(certificate)}
              >
                {certificate.image ? (
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-cyan-500">
                    <FaAward className="text-6xl" />

                    <span className={`text-sm ${secondaryText}`}>
                      Certificate Preview
                    </span>
                  </div>
                )}

                {/* Image Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/50">
                  <div className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <FaSearchPlus className="text-xl" />
                  </div>
                </div>

                {/* Certificate Badge */}
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-md">
                  <FaAward />
                  Verified Learning
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 pt-3">

                <h3 className={`text-xl font-bold leading-snug transition-colors group-hover:text-cyan-500 ${primaryText}`}>
                  {certificate.title}
                </h3>

                <p className={`mt-3 text-sm leading-6 ${secondaryText}`}>
                  {certificate.issuer}
                </p>

                {/* Optional Date */}
                {(certificate.date || certificate.year) && (
                  <div className={`mt-4 flex items-center gap-2 text-sm ${
                    isDark ? "text-slate-500" : "text-slate-500"
                  }`}>
                    <FaCalendarAlt className="text-cyan-500" />
                    <span>{certificate.date || certificate.year}</span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">

                  <button
                    onClick={() => setSelectedCertificate(certificate)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 hover:shadow-cyan-500/40"
                  >
                    <FaSearchPlus />
                    View Certificate
                  </button>

                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all hover:border-cyan-400 hover:text-cyan-500 ${
                        isDark
                          ? "border-white/10 bg-white/5 text-slate-300"
                          : "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                      aria-label="Open credential"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  )}

                </div>
              </div>

            </motion.article>

          ))}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className={`text-sm ${secondaryText}`}>
            Learning never stops. Always exploring, building and improving.
          </p>
        </motion.div>

      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCertificate && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setSelectedCertificate(null)}
          >

            {/* Close Button */}
            <button
              onClick={() => setSelectedCertificate(null)}
              className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-red-500"
              aria-label="Close certificate preview"
            >
              <FaTimes className="text-xl" />
            </button>

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >

              <div className="mb-5 text-center">

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {selectedCertificate.title}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  {selectedCertificate.issuer}
                </p>

              </div>

              {selectedCertificate.image && (
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="mx-auto max-h-[75vh] w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
                />
              )}

              {selectedCertificate.credentialUrl && (
                <div className="mt-5 text-center">
                  <a
                    href={selectedCertificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-600"
                  >
                    Verify Credential
                    <FaExternalLinkAlt />
                  </a>
                </div>
              )}

            </motion.div>

          </motion.div>

        )}
      </AnimatePresence>

    </section>
  );
}

export default Certifications;