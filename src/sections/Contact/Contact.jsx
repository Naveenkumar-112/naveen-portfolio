import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { toast } from "react-toastify";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    toast.info("Sending message...", {
      position: "top-right",
      autoClose: 1500,
    });

    emailjs
      .sendForm(
        "service_6qfg5ed",
        "template_2z6189o",
        form.current,
        "h5JfV3VYNt9ekMOoW"
      )
      .then(
        () => {
          setLoading(false);

          toast.success("Message sent successfully! 🚀", {
            autoClose: 3000,
          });

          form.current.reset();
        },
        (error) => {
          setLoading(false);

          toast.error("Failed to send message ❌", {
            autoClose: 3000,
          });

          console.log(error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-20 transition-colors duration-500 bg-white dark:bg-slate-900"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-5xl font-bold text-center text-cyan-400"
        >
          Contact Me
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-gray-100 border border-gray-300 shadow-xl  rounded-3xl dark:bg-slate-800 dark:border-slate-700"
          >

            <h3 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
              Get in Touch
            </h3>

            <p className="mb-8 leading-8 text-gray-600 dark:text-gray-400">
              I'm currently looking for internships,
              freelance opportunities and full-time
              Java Full Stack Developer roles.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
                <FaEnvelope className="text-xl text-cyan-400" />
                <span>rnknaveen032@gmail.com</span>
              </div>

              <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
                <FaPhone className="text-xl text-cyan-400" />
                <span>+91 9176491263</span>
              </div>

              <a
                href="https://github.com/Naveenkumar-112"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-700 transition dark:text-gray-300 hover:text-cyan-400"
              >
                <FaGithub className="text-xl" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/naveen-kumar-1b78b8374"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-700 transition dark:text-gray-300 hover:text-cyan-400"
              >
                <FaLinkedin className="text-xl" />
                LinkedIn
              </a>

            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 space-y-6 bg-gray-100 border border-gray-300 shadow-xl  rounded-3xl dark:bg-slate-800 dark:border-slate-700"
          >

            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="w-full p-4 text-gray-900 transition bg-white border border-gray-300 outline-none  rounded-xl dark:bg-slate-900 dark:text-white dark:border-slate-700 focus:border-cyan-400"
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="w-full p-4 text-gray-900 transition bg-white border border-gray-300 outline-none  rounded-xl dark:bg-slate-900 dark:text-white dark:border-slate-700 focus:border-cyan-400"
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              required
              className="w-full p-4 text-gray-900 transition bg-white border border-gray-300 outline-none resize-none  rounded-xl dark:bg-slate-900 dark:text-white dark:border-slate-700 focus:border-cyan-400"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 font-bold text-white transition duration-300  rounded-xl bg-cyan-500 hover:bg-cyan-600 hover:scale-105"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;