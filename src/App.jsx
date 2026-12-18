import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Contact from "./sections/Contact/Contact";
import Experience from "./sections/Experience/Experience";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Footer from "./sections/Footer/Footer";
import Loader from "./components/Loader/Loader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Certifications from "./sections/Certifications/Certifications";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" />
      ) : (
        <motion.div
          key="portfolio"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <ScrollProgress />

          <Navbar />

          <Hero />

          <About />

          <Experience />

          <Skills />

          <Certifications />

          <Projects />

          <Contact />

          <Footer />

          <ToastContainer
            position="top-right"
            autoClose={3000}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;