import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  centered?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p
        className={`section-kicker mb-3 ${
          dark ? "!text-white/85" : "text-optimus-muted"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-optimus-blue"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-sm leading-6 sm:text-lg ${
            dark ? "text-white/75" : "text-optimus-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
