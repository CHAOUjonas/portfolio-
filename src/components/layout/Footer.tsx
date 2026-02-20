import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-lg font-bold text-brand-600 dark:text-brand-400 hover:opacity-80 transition-opacity"
            >
              {profile.name}
            </Link>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
              Big Data · Cloud · Ingénierie logicielle
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Liens de navigation du pied de page">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 justify-center" role="list">
              {[
                { href: "/",         label: "Accueil" },
                { href: "/about",    label: "À propos" },
                { href: "/projects", label: "Projets" },
                { href: "/contact",  label: "Contact" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="flex gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              aria-label="Envoyer un email à Jonas Chaou"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-slate-400 dark:text-slate-600">
            © {year} {profile.name}. Construit avec Next.js & TailwindCSS.
          </p>
          <a
            href="https://www.linkedin.com/in/jonas-chaou-7b1314294/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            aria-label="Profil LinkedIn de Jonas Chaou"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
