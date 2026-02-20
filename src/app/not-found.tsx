import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-slate-950 px-6 text-center">
      <p className="text-[8rem] font-black leading-none text-brand-100 dark:text-brand-900" aria-hidden="true">
        404
      </p>
      <h1 className="-mt-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
        Page introuvable
      </h1>
      <p className="mt-4 max-w-md text-slate-600 dark:text-slate-400">
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Button href="/" variant="primary" size="lg">
          Retour à l'accueil
        </Button>
        <Button href="/projects" variant="outline" size="lg">
          Voir mes projets
        </Button>
      </div>
    </div>
  );
}
