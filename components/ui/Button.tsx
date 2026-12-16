import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "tertiary";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-optimus-ink/10 bg-white !text-optimus-ink shadow-sm hover:border-optimus-ink/25 hover:bg-optimus-paper",
  secondary:
    "border border-optimus-blue/60 !text-optimus-ink hover:border-optimus-blue/40 hover:bg-optimus-green-light",
  tertiary:
    "border border-white/40 bg-transparent !text-white hover:bg-white hover:!text-optimus-ink",
};

const iconBoxStyles: Record<ButtonVariant, string> = {
  primary: "bg-optimus-blue text-white",
  secondary: "bg-optimus-navy text-white",
  tertiary: "bg-white/15 text-current group-hover:bg-optimus-blue group-hover:text-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "gap-3 rounded-lg py-1 pl-3 pr-1 text-xs",
  md: "gap-4 rounded-xl py-1.5 pl-4 pr-1.5 text-sm",
  lg: "gap-5 rounded-xl py-2 pl-5 pr-2 text-sm sm:text-base",
};

const iconBoxSizes: Record<ButtonSize, { box: string; icon: number }> = {
  sm: { box: "size-7 rounded-md", icon: 14 },
  md: { box: "size-8 rounded-lg", icon: 16 },
  lg: { box: "size-10 rounded-lg", icon: 18 },
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  disabled = false,
  className = "",
  onClick,
  type = "button",
}: {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}) {
  const classes = `group inline-flex items-center justify-between font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-optimus-blue ${
    disabled ? "pointer-events-none opacity-50" : ""
  } ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span
        className={`flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 ${iconBoxSizes[size].box} ${iconBoxStyles[variant]}`}
      >
        {icon ?? <ArrowRight size={iconBoxSizes[size].icon} />}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-disabled={disabled} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
