import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function ActionButton({
  href,
  children,
  variant = "light",
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light";
  className?: string;
  onClick?: () => void;
}) {
  const base =
    variant === "light"
      ? "bg-white text-optimus-ink hover:bg-optimus-paper"
      : "border border-optimus-ink/10 bg-white text-optimus-ink hover:border-optimus-ink/25";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-between gap-4 rounded-xl py-1.5 pl-4 pr-1.5 text-sm font-semibold shadow-sm transition ${base} ${className}`}
    >
      <span>{children}</span>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-optimus-blue text-white transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight size={16} />
      </span>
    </a>
  );
}
