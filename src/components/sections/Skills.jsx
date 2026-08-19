import SectionTitle from "../ui/SectionTitle.jsx";
import SkillBadge from "../ui/SkillBadge.jsx";
import { skills } from "../../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Compétences"
          title="Ce que je sais faire"
          description="Les outils et langages que j'utilise pour concevoir mes projets, du mobile au backend."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill, index) => (
            <SkillBadge key={skill.key} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
