import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "À propos",
  description: `Découvrez le profil de ${profile.name} — étudiant passionné par le Big Data, le Cloud et l'ingénierie logicielle.`,
};

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Page header */}
      <section
        aria-label="En-tête de la page À propos"
        className="bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950 pt-32 pb-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-500">
            À propos
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-slate-600 dark:text-slate-400">
            {profile.title}
          </p>
        </div>
      </section>

      {/* Bio */}
      <section
        aria-labelledby="bio-heading"
        className="py-20 border-b border-slate-100 dark:border-slate-800"
      >
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionTitle label="Biographie" title="Mon parcours" />
            <div className="prose prose-slate dark:prose-invert max-w-none text-lg leading-relaxed">
              <p>{profile.bio}</p>
              <p className="mt-4">
                Basé au {profile.location}, je me concentre sur la montée en
                compétences dans les technologies de traitement de données à
                grande échelle. Chaque projet que j'entreprends est une
                opportunité d'apprendre, de construire et de m'améliorer.
              </p>
            </div>
          </div>

          {/* Info card */}
          <aside aria-label="Informations de contact">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900 sticky top-28">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Contact
              </h3>
              <ul className="space-y-3 text-sm" role="list">
                <li>
                  <span className="text-slate-500 dark:text-slate-400 block text-xs mb-0.5">Email</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <span className="text-slate-500 dark:text-slate-400 block text-xs mb-0.5">Téléphone</span>
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="font-medium text-slate-800 dark:text-slate-200 hover:text-brand-600 dark:hover:text-brand-400"
                  >
                    {profile.phone}
                  </a>
                </li>
                <li>
                  <span className="text-slate-500 dark:text-slate-400 block text-xs mb-0.5">Localisation</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{profile.location}</span>
                </li>
              </ul>
              <div className="mt-6">
                <Button href="/contact" className="w-full justify-center">
                  Me contacter
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Career goal */}
      <section
        aria-labelledby="career-heading"
        className="py-20 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle label="Objectif" title="Objectif de carrière" />
          <div className="max-w-3xl rounded-2xl border border-brand-200 bg-white p-8 dark:border-brand-800 dark:bg-slate-950">
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              {profile.careerGoal}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Big Data", "Cloud Computing", "Google Cloud", "Spark", "Python", "ETL"].map(
                (tag) => (
                  <Badge key={tag}>{tag}</Badge>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        aria-labelledby="skills-heading"
        className="py-20 border-b border-slate-100 dark:border-slate-800"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle label="Compétences" title="Outils & Technologies" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map(({ category, items }) => (
              <div
                key={category}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
              >
                <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2" role="list">
                  {items.map((item) => (
                    <Badge key={item} role="listitem">{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle label="Valeurs" title="Ce qui me définit" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profile.values.map(({ label, description }) => (
              <article
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900 hover:border-brand-300 dark:hover:border-brand-700 transition-colors"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/40">
                  <span className="text-2xl" aria-hidden="true">✦</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {label}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
