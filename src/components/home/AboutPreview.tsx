import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import { profile } from "@/data/profile";

export default function AboutPreview() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-white py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <SectionTitle
              label="À propos"
              title="Qui suis-je ?"
              subtitle={profile.bio}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {profile.values.map(({ label, description }) => (
                <div
                  key={label}
                  title={description}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/about" variant="outline">
                En savoir plus sur moi
              </Button>
            </div>
          </div>

          {/* Visual card */}
          <div className="relative rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-indigo-50 p-8 dark:border-brand-900 dark:from-brand-950/50 dark:to-indigo-950/50">
            <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400">
              Objectif carrière
            </p>
            <blockquote className="relative">
              <span
                className="absolute -top-4 -left-2 text-6xl text-brand-200 dark:text-brand-800 leading-none select-none"
                aria-hidden="true"
              >
                "
              </span>
              <p className="relative z-10 text-lg font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                {profile.careerGoal}
              </p>
            </blockquote>
            <div className="mt-8 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-sm" aria-hidden="true">
                JC
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white text-sm">
                  {profile.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
