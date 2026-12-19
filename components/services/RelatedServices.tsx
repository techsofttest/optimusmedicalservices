"use client";

import { useCallback, useEffect, useState, type ComponentType } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { servicesData } from "@/data/services";

function ClaimsIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="#1278C1" />
      <path d="M9 7h6" stroke="#1278C1" />
      <path d="M9 12l2 2 4-4" stroke="#8FC642" />
      <path d="M9 17h4" stroke="#1278C1" />
    </svg>
  );
}

function RetailPolicyIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" stroke="#1278C1" />
      <path d="M9.5 12l1.8 1.8 3.7-3.8" stroke="#8FC642" />
    </svg>
  );
}

function GroupPolicyIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" stroke="#1278C1" />
      <path d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" stroke="#1278C1" />
      <circle cx="16.5" cy="9" r="2.5" stroke="#8FC642" />
      <path d="M16.5 14c2.2 0 4 1.6 4 4" stroke="#8FC642" />
    </svg>
  );
}

function AccidentPolicyIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#1278C1" />
      <path d="M12 9v6M9 12h6" stroke="#8FC642" />
    </svg>
  );
}

function CriticalIllnessIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke="#1278C1" />
      <path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2" stroke="#8FC642" />
    </svg>
  );
}

function SmeVerificationIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="7" width="16" height="13" rx="2" stroke="#1278C1" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="#1278C1" />
      <path d="M9.5 13.5l1.8 1.8 3.7-3.8" stroke="#8FC642" />
    </svg>
  );
}

function BillVerificationIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h9l4 4v14H6V3z" stroke="#1278C1" />
      <path d="M15 3v4h4" stroke="#1278C1" />
      <circle cx="11.5" cy="13.5" r="2.5" stroke="#8FC642" />
      <path d="M13.5 15.5l2 2" stroke="#8FC642" />
    </svg>
  );
}

const iconMap: Record<string, ComponentType> = {
  "01": ClaimsIcon,
  "02": RetailPolicyIcon,
  "03": GroupPolicyIcon,
  "04": AccidentPolicyIcon,
  "05": CriticalIllnessIcon,
  "06": SmeVerificationIcon,
  "07": BillVerificationIcon,
};

export function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const otherServices = servicesData.filter((s) => s.slug !== currentSlug);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="border-t border-optimus-ink/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker mb-2 text-optimus-muted">
              More solutions
            </p>
            <h2 className="font-display text-2xl font-semibold text-optimus-blue sm:text-3xl">
              Explore other services
            </h2>
          </div>
          <a
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-optimus-ink transition hover:gap-3"
          >
            View all services
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="overflow-hidden py-2 -my-2" ref={emblaRef}>
          <div className="-ml-4 flex">
            {otherServices.map((other) => {
              const Icon = iconMap[other.number] ?? ClaimsIcon;
              return (
                <div
                  key={other.slug}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <a
                    href={`/services/${other.slug}`}
                    className="service-card group relative flex h-[280px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/40 bg-white p-6 text-optimus-ink"
                  >
                    <div className="flex items-start justify-between">
                      <div className="inline-flex origin-top-left transition-transform duration-300 group-hover:scale-55 [&>svg]:stroke-[0.8] [&>svg]:transition-all [&>svg]:duration-300 group-hover:[&>svg]:stroke-[1.2]">
                        <Icon />
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-optimus-ink/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                    </div>

                    <div className="mt-4">
                      <h3 className="max-w-sm text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                        {other.title}
                      </h3>
                      <p className="mt-0 max-h-0 translate-y-4 overflow-hidden text-sm leading-6 text-optimus-muted opacity-0 transition-all duration-300 group-hover:mt-2.5 group-hover:max-h-40 group-hover:translate-y-0 group-hover:opacity-100">
                        {other.shortDescription}
                      </p>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {otherServices.map((other, index) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to ${other.title}`}
                className={`h-2 rounded-full transition-all ${
                  selectedIndex === index
                    ? "w-7 bg-optimus-blue"
                    : "w-2 bg-optimus-ink/20"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous service"
              className="flex size-11 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next service"
              className="flex size-11 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
