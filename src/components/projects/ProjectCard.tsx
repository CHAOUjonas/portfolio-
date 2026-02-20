import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { Project } from "@/data/profile";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {project.shortDesc}
        </p>
      </div>

      {/* Stack */}
      <div className="mb-6 flex flex-wrap gap-2" role="list" aria-label="Stack technique">
        {project.stack.slice(0, 4).map((tech) => (
          <Badge key={tech} variant="outline" role="listitem">
            {tech}
          </Badge>
        ))}
        {project.stack.length > 4 && (
          <Badge variant="outline">+{project.stack.length - 4}</Badge>
        )}
      </div>

      {/* Features preview */}
      {featured && (
        <ul className="mb-6 space-y-1" aria-label="Fonctionnalités principales">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
              <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* CTA */}
      <div className="mt-auto">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
          aria-label={`Voir les détails du projet ${project.title}`}
        >
          Voir le projet
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
