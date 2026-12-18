"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

const stats = [
  { target: 2016, suffix: "", label: "Founding year" },
  { target: 29, suffix: "", label: "Insurance partnerships" },
  { target: 16, suffix: "", label: "States covered · Decade of experience" },
  { target: 35, suffix: "", label: "Professional doctors" },
];

function AnimatedStatNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <p ref={ref} className="stat-number relative text-5xl font-semibold text-white sm:text-6xl">
      {display.toLocaleString()}
      {suffix}
    </p>
  );
}

function StatAbstractIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
        <circle cx="85" cy="85" r="55" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="85" cy="85" r="35" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="85" cy="85" r="15" stroke="#8FC642" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
        <rect x="35" y="35" width="60" height="60" rx="14" stroke="currentColor" strokeWidth="1.5" />
        <rect x="55" y="55" width="40" height="40" rx="10" stroke="#8FC642" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
        <path d="M25 95L95 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M50 95L95 50" stroke="#8FC642" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M75 95L95 75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
      <path d="M20 75H42L52 50L64 88L74 62L84 75H105" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="84" cy="75" r="4" stroke="#8FC642" strokeOpacity="0.4" strokeWidth="1.5" />
    </svg>
  );
}

export function CompanyScale() {
  return (
    <section className="relative overflow-hidden bg-optimus-navy py-24 text-white sm:py-32">
      <div className="absolute -right-40 -top-40 size-[500px] rounded-full border border-white/10" />
      <div className="absolute -right-20 -top-20 size-[350px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -left-24 -top-44 h-88 w-[520px] rounded-full bg-optimus-green/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-44 -right-24 h-88 w-[520px] rounded-full bg-optimus-green/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={14} className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker mb-5 !text-white">
              Growing with purpose
            </p>
            <h2 className="font-display text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Scaling up with purpose and vision.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-7 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-white/75">
              In our early years, our operations were confined to Kerala.
              However, within just two years, our proficiency and innovative
              methodologies attracted the attention of insurance companies,
              prompting invitations to extend our services to Tamil Nadu,
              Karnataka, Andhra Pradesh, and Telangana.
            </p>

            <Button href="/about-us" variant="primary" size="md">
              Learn more about us
            </Button>
          </div>
        </ScrollParallax>

        <ScrollParallax offset={22} className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl border border-white/20 p-7 ${
                index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <StatAbstractIcon index={index} />
              <AnimatedStatNumber target={stat.target} suffix={stat.suffix} />
              <p className="relative mt-10 text-lg leading-6 text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
