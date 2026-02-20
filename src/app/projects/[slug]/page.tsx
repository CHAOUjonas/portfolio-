import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { projects } from "@/data/profile";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.title,
    description: project.shortDesc,
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <section
        aria-label="En-tête du projet"
        className="bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950 pt-32 pb-20"
      >
        <div className="mx-auto max-w-4xl px-6">
          {/* Breadcrumb */}
          <nav aria-label="Fil d'Ariane" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <Link href="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Projets
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-slate-800 dark:text-slate-200 font-medium truncate max-w-xs">
                {project.title}
              </li>
            </ol>
          </nav>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.shortDesc}
          </p>

          {/* Stack */}
          <div className="mt-6 flex flex-wrap gap-2" role="list" aria-label="Stack technique">
            {project.stack.map((tech) => (
              <Badge key={tech} role="listitem">{tech}</Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20" aria-label="Détails du projet">
        <div className="mx-auto max-w-4xl px-6 space-y-12">

          {/* Context */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Contexte
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.context}
            </p>
          </div>

          {/* Role */}
          <div className="rounded-2xl border-l-4 border-brand-500 bg-brand-50 dark:bg-brand-950/30 pl-6 py-4 pr-4">
            <h2 className="font-bold text-slate-900 dark:text-white mb-2">
              Mon rôle
            </h2>
            <p className="text-slate-700 dark:text-slate-300">{project.role}</p>
          </div>

          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Fonctionnalités clés
            </h2>
            <ul className="space-y-3" aria-label="Fonctionnalités principales">
              {project.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 text-xs font-bold" aria-hidden="true">
                    {i + 1}
                  </div>
                  <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Learnings */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Ce que j'ai appris
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.learnings}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4">
            {project.github && (
              <Button href={project.github} variant="outline" external>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                Voir sur GitHub
              </Button>
            )}
            {project.demo && (
              <Button href={project.demo} variant="primary" external>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Voir la démo
              </Button>
            )}
            <Button href="/projects" variant="ghost">
              ← Retour aux projets
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
