import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";

export default function ContactCTA() {
  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-cta-title"
      className="bg-gradient-to-br from-brand-600 to-indigo-700 py-24 dark:from-brand-900 dark:to-indigo-900"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-200">
          Travaillons ensemble
        </p>
        <h2
          id="contact-cta-title"
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          Vous avez un projet ?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-brand-100 dark:text-brand-200">
          Je suis ouvert aux opportunités de stage, alternance et projets
          techniques — notamment autour du Big Data et du Cloud.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/contact"
            size="lg"
            className="bg-white text-brand-700 hover:bg-brand-50 shadow-lg"
          >
            Me contacter
          </Button>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/50 px-8 py-4 text-base font-semibold text-white hover:border-white hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  );
}
