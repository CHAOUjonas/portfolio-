type SectionTitleProps = {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {label && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400">
          {label}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
