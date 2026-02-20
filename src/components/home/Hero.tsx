import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Présentation principale"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950"
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl dark:bg-brand-800/20" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-800/20" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-32">
        <div className="max-w-3xl animate-fade-in-up">
          {/* Label */}
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Disponible • Big Data & Cloud
          </p>

          {/* Name */}
          <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            {profile.name}
          </h1>

          {/* Title */}
          <p className="mt-4 text-2xl font-semibold text-brand-600 dark:text-brand-400 sm:text-3xl">
            {profile.title}
          </p>

          {/* Tagline */}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {profile.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact" size="lg" variant="primary">
              Me contacter
            </Button>
            <Button href="/projects" size="lg" variant="outline">
              Voir mes projets
            </Button>
          </div>

          {/* Quick stats */}
          <div className="mt-16 flex flex-wrap gap-8">
            {[
              { value: "2", label: "Projets majeurs" },
              { value: "5+", label: "Langages maîtrisés" },
              { value: "100%", label: "Projets concrets" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="text-3xl font-bold text-brand-600 dark:text-brand-400">
                  {value}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-500">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
