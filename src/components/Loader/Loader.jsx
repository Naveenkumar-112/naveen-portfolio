import { motion } from "framer-motion";
import useTheme from "../../hooks/useTheme";

function Loader() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-[#080B16]" : "bg-[#F8FAFF]"
      }`}
    >
      {/* Background Glow Effects */}
      <div
        className={`absolute -left-32 -top-32 h-96 w-96 rounded-full blur-[120px] ${
          isDark ? "bg-purple-600/20" : "bg-purple-400/20"
        }`}
      />

      <div
        className={`absolute -bottom-32 -right-32 h-96 w-96 rounded-full blur-[120px] ${
          isDark ? "bg-cyan-500/20" : "bg-blue-400/20"
        }`}
      />

      {/* Main Loader */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center px-6 text-center">

        {/* Animated NK Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="relative mb-10 flex h-28 w-28 items-center justify-center"
        >
          {/* Rotating Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/50"
          />

          {/* Inner Glow */}
          <div className="absolute inset-3 rounded-full bg-gradient-to-br from-purple-600/20 via-blue-500/20 to-cyan-400/20 blur-md" />

          {/* Logo */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 shadow-[0_0_45px_rgba(99,102,241,0.35)]">
            <span className="text-3xl font-black tracking-tight text-white">
              NK
            </span>
          </div>

          {/* Orbiting Dot */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0"
          >
            <div className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.9)]" />
          </motion.div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className={`text-3xl font-black tracking-[0.12em] sm:text-4xl ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          NAVEENKUMAR
          <span className="ml-2 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            R
          </span>
        </motion.h1>

        {/* Professional Roles */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className={`mt-4 text-sm font-medium tracking-wide sm:text-base ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          AI Engineer
          <span className="mx-2 text-purple-500">•</span>
          Software Developer
          <span className="mx-2 text-purple-500">•</span>
          UI/UX Designer
        </motion.p>

        {/* Loading Progress */}
        <div className="mt-12 w-full max-w-xs">

          <div
            className={`mb-3 flex justify-between text-xs font-semibold tracking-widest ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <span>INITIALIZING EXPERIENCE</span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              PLEASE WAIT
            </motion.span>
          </div>

          <div
            className={`h-1.5 overflow-hidden rounded-full ${
              isDark ? "bg-slate-800" : "bg-slate-200"
            }`}
          >
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
              className="h-full rounded-full bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 shadow-[0_0_15px_rgba(99,102,241,0.6)]"
            />
          </div>
        </div>

        {/* Bottom Branding */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className={`mt-10 text-xs tracking-widest ${
            isDark ? "text-slate-600" : "text-slate-400"
          }`}
        >
          DESIGNED & BUILT WITH PASSION
        </motion.p>

      </div>
    </motion.div>
  );
}

export default Loader;