"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { SectionHeading } from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "Optimus Medical Service has significantly improved our claim processing efficiency. Their detailed verification services have reduced fraudulent claims, saving us both time and money.",
    person: "Rajesh Nair",
    company: "Star Health Insurance",
  },
  {
    quote:
      "We have been working with Optimus for years, and their commitment to accuracy and transparency is unparalleled. They always ensure timely verification of claims.",
    person: "Priya Menon",
    company: "HDFC ERGO General Insurance",
  },
  {
    quote:
      "Optimus Medical Service Pvt. Ltd. has been a game-changer for our insurance business. Their verification solutions have enhanced our customer trust and streamlined our operations.",
    person: "Arun Kumar",
    company: "ICICI Lombard",
  },
  {
    quote:
      "Their field investigators and medical panel provide thorough, well-documented reports that help our claims team settle genuine cases faster.",
    person: "Deepa Krishnan",
    company: "Care Health Insurance",
  },
  {
    quote:
      "Consistent turnaround times and clear clinical audits make Optimus our go-to partner for complex cashless and reimbursement verifications.",
    person: "Vikram Reddy",
    company: "Niva Bupa Health",
  },
  {
    quote:
      "From retail policies to group corporate claims, their attention to detail and compliance standards have been exemplary across South India.",
    person: "Meera Thomas",
    company: "Bajaj Allianz",
  },
];

export function Reviews() {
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
    <section id="reviews" className="relative overflow-hidden bg-optimus-paper py-24 sm:py-32">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Client experiences"
            title={
              <>
                Hear from those who
                <br />
                trust us.
              </>
            }
          />

          <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-optimus-muted">
              Discover how Optimus Medical Insurance Investigation Services has
              delivered reliability, accuracy, and peace of mind to our valued
              clients.
            </p>
            <Button href="#contact" variant="secondary" size="md" className="shrink-0">
              Work with us
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-3 flex">
            {testimonials.map((review) => (
              <div
                key={review.person}
                className="min-w-0 shrink-0 grow-0 basis-full pl-3 sm:basis-1/2 lg:basis-1/4"
              >
                <div className="flex h-full flex-col justify-between rounded-3xl border border-optimus-ink/10 bg-white p-6">
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex gap-1 text-optimus-green">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className="text-lg leading-none">
                            ★
                          </span>
                        ))}
                      </div>
                      <Quote
                        size={22}
                        strokeWidth={1.5}
                        className="text-optimus-ink/20"
                      />
                    </div>

                    <p className="text-sm leading-6 text-optimus-ink sm:text-base">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-4 border-t border-optimus-ink/10 pt-6">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-optimus-navy text-xs font-semibold text-white">
                      {review.person
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-optimus-ink">
                        {review.person}
                      </p>
                      <p className="text-xs text-optimus-muted">
                        {review.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((review, index) => (
              <button
                key={review.person}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to review ${index + 1}`}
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
              aria-label="Previous review"
              className="flex size-11 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next review"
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
