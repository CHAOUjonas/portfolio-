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

        <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-6 text-center">
          <p className="text-xs text-slate-400 dark:text-slate-600">
            © {year} {profile.name}. Construit avec Next.js & TailwindCSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
