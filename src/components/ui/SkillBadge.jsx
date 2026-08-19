import { motion } from "framer-motion";
import {
  SiFlutter,
  SiDart,
  SiNodedotjs,
  SiExpress,
  SiGodotengine,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaProjectDiagram } from "react-icons/fa";

const ICONS = {
  flutter: SiFlutter,
  dart: SiDart,
  node: SiNodedotjs,
  express: SiExpress,
  godot: SiGodotengine,
  gdscript: SiGodotengine,
  uml: FaProjectDiagram,
  git: SiGit,
  github: SiGithub,
};

export default function SkillBadge({ skill, index = 0 }) {
  const Icon = ICONS[skill.key] ?? FaProjectDiagram;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.04 }}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-6 text-center shadow-card transition-colors hover:border-accent"
    >
      <Icon className="h-8 w-8 text-accent transition-transform duration-300 group-hover:scale-110" />
      <div>
        <p className="font-display text-sm font-semibold text-ink">{skill.name}</p>
        <p className="mt-1 text-xs text-inkSoft">{skill.description}</p>
      </div>
    </motion.div>
  );
}
