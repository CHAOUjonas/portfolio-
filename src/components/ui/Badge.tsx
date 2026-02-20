import { HTMLAttributes, ReactNode } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  variant?: "default" | "outline";
  className?: string;
};

export default function Badge({
  children,
  variant = "default",
  className = "",
  ...rest
}: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors";
  const variants = {
    default:
      "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
    outline:
      "border border-brand-300 text-brand-600 dark:border-brand-700 dark:text-brand-400",
  };
  return (
    <span className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </span>
  );
}
