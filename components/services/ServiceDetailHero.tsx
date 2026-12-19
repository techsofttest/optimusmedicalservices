import type { ComponentType } from "react";

function ServiceHeroIcon({ number }: { number: string }) {
  const map: Record<string, ComponentType> = {
    "01": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="14" height="18" rx="2" stroke="#FFFFFF" />
        <path d="M9 7h6" stroke="#FFFFFF" />
        <path d="M9 12l2 2 4-4" stroke="#8FC642" />
        <path d="M9 17h4" stroke="#FFFFFF" />
      </svg>
    ),
    "02": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" stroke="#FFFFFF" />
        <path d="M9.5 12l1.8 1.8 3.7-3.8" stroke="#8FC642" />
      </svg>
    ),
    "03": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3" stroke="#FFFFFF" />
        <path d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" stroke="#FFFFFF" />
        <circle cx="16.5" cy="9" r="2.5" stroke="#8FC642" />
        <path d="M16.5 14c2.2 0 4 1.6 4 4" stroke="#8FC642" />
      </svg>
    ),
    "04": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#FFFFFF" />
        <path d="M12 9v6M9 12h6" stroke="#8FC642" />
      </svg>
    ),
    "05": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke="#FFFFFF" />
        <path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2" stroke="#8FC642" />
      </svg>
    ),
    "06": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="7" width="16" height="13" rx="2" stroke="#FFFFFF" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="#FFFFFF" />
        <path d="M9.5 13.5l1.8 1.8 3.7-3.8" stroke="#8FC642" />
      </svg>
    ),
    "07": () => (
      <svg width="200" height="200" viewBox="0 0 24 24" fill="none" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h9l4 4v14H6V3z" stroke="#FFFFFF" />
        <path d="M15 3v4h4" stroke="#FFFFFF" />
        <circle cx="11.5" cy="13.5" r="2.5" stroke="#8FC642" />
        <path d="M13.5 15.5l2 2" stroke="#8FC642" />
      </svg>
    ),
  };
  const Icon = map[number] ?? map["01"];
  return <Icon />;
}

export function ServiceDetailHero({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative flex min-h-[320px] items-end overflow-hidden bg-optimus-navy pb-10 pt-28 text-white sm:min-h-[360px] sm:pb-12 sm:pt-32">
      {/* <div className="pointer-events-none absolute -left-24 -top-32 h-80 w-[440px] rounded-full bg-optimus-blue/25 blur-3xl" /> */}
      {/* <div className="pointer-events-none absolute -bottom-40 -right-24 h-80 w-[480px] rounded-full bg-optimus-green/15 blur-3xl" /> */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-[460px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-12 -top-12 size-[300px] rounded-full border border-white/10" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      >
        <defs>
          <pattern id="service-hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#service-hero-grid)" />
      </svg>
      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:px-14">
        <div className="max-w-3xl">
          <h1 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
            {description}
          </p>
        </div>
        <div className="hidden shrink-0 lg:block">
          <ServiceHeroIcon number={number} />
        </div>
      </div>
    </section>
  );
}
