import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez ${profile.name} par email, téléphone ou via le formulaire. Disponible pour des opportunités Big Data & Cloud.`,
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Bonjour Jonas, je vous contacte depuis votre portfolio."
  )}`;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <section
        aria-label="En-tête de la page Contact"
        className="bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950 pt-32 pb-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-500">
            Contact
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            Travaillons ensemble
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-slate-600 dark:text-slate-400">
            Vous avez un projet, une opportunité ou une question ? Je suis
            disponible et ouvert à la discussion.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20" aria-label="Informations de contact et formulaire">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-5">

          {/* Left — info */}
          <aside className="lg:col-span-2 space-y-6" aria-label="Coordonnées">
            {/* Email card */}
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-brand-300 hover:bg-white transition-all dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700 dark:hover:bg-slate-800"
              aria-label={`Envoyer un email à ${profile.email}`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-colors" aria-hidden="true">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Email</p>
                <p className="font-semibold text-brand-600 dark:text-brand-400 break-all">{profile.email}</p>
              </div>
            </a>

            {/* Phone card */}
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-brand-300 hover:bg-white transition-all dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700 dark:hover:bg-slate-800"
              aria-label={`Appeler le ${profile.phone}`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-colors" aria-hidden="true">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Téléphone</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{profile.phone}</p>
              </div>
            </a>

            {/* WhatsApp card */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-green-300 hover:bg-white transition-all dark:border-slate-700 dark:bg-slate-900 dark:hover:border-green-700 dark:hover:bg-slate-800"
              aria-label="Contacter via WhatsApp"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors" aria-hidden="true">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">WhatsApp</p>
                <p className="font-semibold text-green-600 dark:text-green-400">Ouvrir WhatsApp</p>
              </div>
            </a>

            {/* Response info */}
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Je réponds généralement sous{" "}
                <span className="font-semibold text-slate-700 dark:text-slate-300">24–48 heures</span>.
              </p>
            </div>
          </aside>

          {/* Right — form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
                Envoyer un message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
