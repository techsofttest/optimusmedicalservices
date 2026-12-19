export function NewsDetailHero({
  category,
  date,
  title,
  description,
}: {
  category: string;
  date: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative flex min-h-[340px] items-center overflow-hidden bg-optimus-navy pb-14 pt-32 text-white sm:min-h-[380px] sm:pb-16 sm:pt-40">
      <div className="pointer-events-none absolute -left-24 -top-32 h-80 w-[440px] rounded-full bg-optimus-blue/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-80 w-[480px] rounded-full bg-optimus-green/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -top-32 size-[460px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 size-[320px] rounded-full border border-white/10" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      >
        <defs>
          <pattern id="news-hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#news-hero-grid)" />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center text-xs font-medium tracking-wide text-white/90">
            {category} · {date}
          </span>
          <h1 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
