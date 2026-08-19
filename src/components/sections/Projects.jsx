import SectionTitle from "../ui/SectionTitle.jsx";
import ProjectCard from "../ui/ProjectCard.jsx";
import { projects } from "../../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="bg-surfaceAlt/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Projets"
          title="Réalisations récentes"
          description="Quatre projets qui reflètent mon travail en mobile, web et développement de jeu."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
