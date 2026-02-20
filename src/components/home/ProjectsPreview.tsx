import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/profile";

export default function ProjectsPreview() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-preview-title"
      className="bg-white py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionTitle
            label="Projets"
            title="Ce que j'ai construit"
            subtitle="Des projets techniques concrets couvrant le réseau, le backend et l'automatisation."
          />
          <Button href="/projects" variant="outline" size="sm">
            Tous les projets →
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
