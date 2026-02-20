import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/projects/ProjectCard";
import { profile, projects } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projets",
  description: `Découvrez les projets techniques de ${profile.name} : moteur de jeu C++, plateforme d'automatisation, et plus.`,
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <section
        aria-label="En-tête de la page Projets"
        className="bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950 pt-32 pb-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle
            label="Projets"
            title="Ce que j'ai construit"
            subtitle="Des projets concrets qui couvrent le réseau bas-niveau, l'architecture distribuée et l'automatisation de services."
          />
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-20" aria-label="Liste des projets">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} featured={i === 0} />
            ))}
          </div>

          {projects.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-400">
              Aucun projet disponible pour l'instant.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
