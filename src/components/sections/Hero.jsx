import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import AnimatedGradientBg from "../ui/AnimatedGradientBg.jsx";
import { profile } from "../../data/profile.js";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-[76px]"
    >
      <AnimatedGradientBg />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="mb-4 inline-block rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm font-medium text-accent backdrop-blur"
          >
            Bienvenue sur mon portfolio
          </motion.span>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {profile.fullName}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-xl font-semibold text-accent2 sm:text-2xl"
          >
            {profile.title}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-lg text-inkSoft">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Me contacter
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto"
        >
          <div className="animate-float">
            <div className="relative mx-auto h-56 w-56 sm:h-72 sm:w-72">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-accent2 opacity-40 blur-2xl" />
              <img
                src={profile.photo}
                alt={profile.fullName}
                loading="lazy"
                className="relative h-full w-full rounded-full border-4 border-surface object-cover shadow-card"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-inkSoft"
      >
        Découvrir
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <FiArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
