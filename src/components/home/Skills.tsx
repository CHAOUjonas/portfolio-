import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";
import { profile } from "@/data/profile";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="bg-slate-50 py-24 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          label="Compétences"
          title="Outils & Technologies"
          subtitle="Un ensemble d'outils que j'utilise pour concevoir, développer et déployer des solutions concrètes."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map(({ category, items }) => (
            <article
              key={category}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700"
            >
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2" role="list" aria-label={`Compétences ${category}`}>
                {items.map((item) => (
                  <Badge key={item} role="listitem">
                    {item}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
