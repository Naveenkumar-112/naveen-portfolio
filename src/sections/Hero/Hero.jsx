import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profile from "../../assets/images/profile.jpg.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden
      dark:bg-slate-950 bg-white
      dark:text-white text-black"
    >
      {/* Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl dark:hidden"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl dark:hidden"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 text-lg mb-3">👋 Hello, I'm</p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            <span className="dark:text-white text-black">Naveen</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Kumar
            </span>
          </h1>

          <div className="mt-6">
            <TypeAnimation
              sequence={[
                "Java Full Stack Developer",
                2000,
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Problem Solver",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-2xl md:text-3xl font-bold text-cyan-400"
            />
          </div>

          <p className="mt-6 leading-8 max-w-xl
            dark:text-gray-400 text-gray-700">
            Passionate Java Full Stack Developer building modern web apps.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-10 flex-wrap">

            <Link to="projects" smooth duration={500}>
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-7 py-3 rounded-xl">
                View Projects
              </button>
            </Link>

            <a
              href="/Resume.pdf"
              download
              className="border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white px-7 py-3 rounded-xl"
            >
              Download Resume
            </a>

          </div>

          {/* Social */}
          <div className="flex gap-6 mt-10 text-3xl">

            <a className="text-gray-500 hover:text-cyan-400" href="#">
              <FaGithub />
            </a>

            <a className="text-gray-500 hover:text-cyan-400" href="#">
              <FaLinkedin />
            </a>

            <a className="text-gray-500 hover:text-cyan-400" href="#">
              <FaEnvelope />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-center"
        >
          <motion.img
            src={profile}
            alt="profile"
            className="w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;