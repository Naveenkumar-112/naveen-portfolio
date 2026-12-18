import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaExternalLinkAlt,
} from "react-icons/fa";

import { toast } from "react-toastify";
import useTheme from "../../hooks/useTheme";

function Contact() {
  const form = useRef(null);
  const [loading, setLoading] = useState(false);

  const { theme } = useTheme();
  const isDark = theme === "dark";

  // THEME STYLES
  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-gray-400" : "text-slate-600";
  const textMuted = isDark ? "text-gray-500" : "text-slate-500";

  const cardStyle = isDark
    ? "border-white/10 bg-[#101727]/80"
    : "border-slate-200 bg-white/90 shadow-xl shadow-slate-200/50";

  const inputStyle = isDark
    ? "bg-[#080D19] border-white/10 text-white placeholder-gray-600"
    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400";

  const inputFocus = isDark
    ? "focus:border-violet-500 focus:ring-violet-500/10"
    : "focus:border-violet-500 focus:ring-violet-500/10";

  // EMAILJS FUNCTIONALITY
  const sendEmail = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    toast.info("Sending your message...", {
      position: "top-right",
      autoClose: 1500,
    });

    try {
      await emailjs.sendForm(
        "service_6qfg5ed",
        "template_2z6189o",
        form.current,
        "h5JfV3VYNt9ekMOoW"
      );

      toast.success("Message sent successfully! 🚀", {
        position: "top-right",
        autoClose: 3000,
      });

      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      toast.error("Unable to send your message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  // CONTACT INFORMATION
  const contactDetails = [
    {
      icon: <FaEnvelope />,
      label: "Email Address",
      value: "rnknaveen032@gmail.com",
      href: "mailto:rnknaveen032@gmail.com",
      color: "text-violet-500",
      bg: isDark ? "bg-violet-500/10" : "bg-violet-100",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Location",
      value: "Chennai, India",
      href: null,
      color: "text-cyan-500",
      bg: isDark ? "bg-cyan-500/10" : "bg-cyan-100",
    },
  ];

  // SOCIAL LINKS
  const socialLinks = [
    {
      icon: <FaGithub />,
      name: "GitHub",
      href: "https://github.com/Naveenkumar-112",
      hover: "hover:text-violet-500 hover:border-violet-400/50",
    },
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/naveen-kumar-1b78b8374",
      hover: "hover:text-blue-500 hover:border-blue-400/50",
    },
  ];

  return (
    <section
      id="contact"
      className={`relative min-h-screen overflow-hidden px-6 py-24 transition-colors duration-500 ${
        isDark
          ? "bg-[#080B16] text-white"
          : "bg-[#F8F9FF] text-slate-900"
      }`}
    >
      {/* BACKGROUND EFFECTS */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-10 -left-40 w-[450px] h-[450px] rounded-full blur-[140px] ${
            isDark ? "bg-violet-600/10" : "bg-violet-400/15"
          }`}
        />

        <div
          className={`absolute bottom-0 -right-40 w-[450px] h-[450px] rounded-full blur-[140px] ${
            isDark ? "bg-blue-600/10" : "bg-blue-400/15"
          }`}
        />

        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] ${
            isDark ? "bg-cyan-500/[0.04]" : "bg-cyan-400/[0.08]"
          }`}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* SECTION HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-violet-500" />

            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-500">
              Let's Connect
            </span>

            <span className="w-10 h-[2px] bg-cyan-400" />
          </div>

          <h2
            className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight ${textPrimary}`}
          >
            Get in{" "}
            <span className="bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Touch.
            </span>
          </h2>

          <p
            className={`max-w-2xl mx-auto mt-6 leading-8 text-base sm:text-lg ${textSecondary}`}
          >
            Have an opportunity, project idea, or just want to connect?
            I'd love to hear from you. Let's create something meaningful
            together.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">

          {/* LEFT CONTACT INFORMATION */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`relative overflow-hidden rounded-3xl border p-8 sm:p-10 transition-colors duration-500 ${
              isDark
                ? "border-white/10 bg-gradient-to-br from-[#111827] to-[#0B1020]"
                : "border-slate-200 bg-gradient-to-br from-white to-violet-50 shadow-xl shadow-slate-200/50"
            }`}
          >
            <div
              className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[90px] ${
                isDark ? "bg-violet-600/10" : "bg-violet-400/15"
              }`}
            />

            <div className="relative z-10">

              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500 mb-5">
                Contact Information
              </span>

              <h3
                className={`text-3xl sm:text-4xl font-bold leading-tight ${textPrimary}`}
              >
                Let's start a.

                <span className="block text-violet-500">
                  conversation.
                </span>
              </h3>

              <p className={`mt-6 leading-8 ${textSecondary}`}>
                I'm interested in internship opportunities,
                software development, AI projects, and collaborating
                with people who enjoy building innovative solutions.
              </p>

              {/* CONTACT DETAILS */}

              <div className="mt-10 space-y-5">
                {contactDetails.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                      isDark
                        ? "border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06]"
                        : "border-slate-200 bg-white hover:border-violet-200 hover:shadow-md"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center text-xl ${item.color} shrink-0`}
                    >
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className={`text-xs mb-1 ${textMuted}`}>
                        {item.label}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className={`text-sm sm:text-base font-medium hover:text-cyan-500 transition break-all ${textPrimary}`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className={`text-sm sm:text-base font-medium ${textPrimary}`}>
                          {item.value}
                        </p>
                      )}
                    </div>

                    {item.href && (
                      <FaExternalLinkAlt
                        className={`${textMuted} text-sm`}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* SOCIAL LINKS */}

              <div className="mt-10">
                <p className={`text-sm font-medium mb-5 ${textSecondary}`}>
                  Find me on social platforms
                </p>

                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
                        isDark
                          ? "border-white/10 bg-white/[0.03] text-gray-400"
                          : "border-slate-200 bg-white text-slate-600 shadow-sm"
                      } ${social.hover}`}
                    >
                      <span className="text-xl">
                        {social.icon}
                      </span>

                      <span className="text-sm font-medium">
                        {social.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* AVAILABILITY */}

              <div
                className={`mt-10 flex items-center gap-3 border-t pt-7 ${
                  isDark ? "border-white/10" : "border-slate-200"
                }`}
              >
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />

                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
                </span>

                <p className={`text-sm ${textSecondary}`}>
                  Open to internship and entry-level opportunities
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className={`relative rounded-3xl border backdrop-blur-xl p-8 sm:p-10 shadow-2xl transition-colors duration-500 ${cardStyle}`}
          >
            {/* FORM HEADING */}

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-violet-500 ${
                    isDark ? "bg-violet-500/15" : "bg-violet-100"
                  }`}
                >
                  <FaPaperPlane />
                </div>

                <span className="text-sm font-semibold text-violet-500 uppercase tracking-wider">
                  Send a Message
                </span>
              </div>

              <h3 className={`text-2xl font-bold ${textPrimary}`}>
                Let's talk about your idea.
              </h3>

              <p className={`text-sm mt-2 ${textMuted}`}>
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            {/* FORM */}

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-6"
            >
              {/* NAME */}

              <div>
                <label
                  htmlFor="contact-name"
                  className={`block text-sm font-medium mb-2 ${textSecondary}`}
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="from_name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={`w-full px-5 py-4 rounded-xl border outline-none transition-all duration-300 focus:ring-2 ${inputStyle} ${inputFocus}`}
                />
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="contact-email"
                  className={`block text-sm font-medium mb-2 ${textSecondary}`}
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="from_email"
                  placeholder="example@email.com"
                  autoComplete="email"
                  required
                  maxLength={150}
                  className={`w-full px-5 py-4 rounded-xl border outline-none transition-all duration-300 focus:ring-2 ${inputStyle} ${inputFocus}`}
                />
              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor="contact-message"
                  className={`block text-sm font-medium mb-2 ${textSecondary}`}
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your idea or opportunity..."
                  required
                  maxLength={3000}
                  className={`w-full px-5 py-4 rounded-xl border outline-none resize-none transition-all duration-300 focus:ring-2 ${inputStyle} ${inputFocus}`}
                />
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="group w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-cyan-500 shadow-lg shadow-violet-900/20 hover:shadow-violet-500/20 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />

                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message

                    <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </>
                )}
              </button>

              <p className={`text-xs text-center ${textMuted}`}>
                Your message will be sent directly to my email.
              </p>
            </form>
          </motion.div>
        </div>

        {/* BOTTOM MESSAGE */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className={`text-sm ${textMuted}`}>
            Thanks for visiting my portfolio.
          </p>

          <p className={`mt-2 font-medium ${textSecondary}`}>
            Let's build something amazing together.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;