"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";

function OptimusCrossIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M12.5 3h7l-2.5 6.5h6l-2.5 6H14l-1.5-12.5z"
        fill="#1278C1"
      />
      <path
        d="M15.5 25h-7l2.5-6.5H5l2.5-6H14l1.5 12.5z"
        fill="#8FC642"
      />
    </svg>
  );
}

const values = [
  "Integrity",
  "Compliance",
  "Accuracy",
  "Detection",
  "Verification",
  "Protection",
];

export function About({ showReadMore = true }: { showReadMore?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % values.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="relative overflow-hidden bg-optimus-paper py-24 sm:py-32">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={16} className="text-center">
          <SectionHeading
            eyebrow="The Optimus story"
            title="Investigating. Protecting. Delivering Truth."
            description="Established in 2016, Optimus Medical Services embarked on its journey in Kerala, specializing in health insurance medical claim investigations. Initially serving just two Third-Party Administrators (TPAs), we quickly honed our expertise by deploying a team of highly trained doctors and field personnel. This strategic approach allowed us to excel in our domain and expand our clientele within the health insurance sector."
            centered
          />


          {showReadMore && (
            <div className="mt-8 flex justify-center">
              <Button href="/about-us" variant="secondary" size="md">
                Read more
              </Button>
            </div>
          )}
        </ScrollParallax>

        <ScrollParallax
          offset={24}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          <div className="grid grid-cols-5 grid-rows-2 gap-4">
            <div className="relative col-span-3 row-span-2 min-h-[380px] overflow-hidden rounded-tl-[5rem] rounded-br-[3rem] sm:min-h-[440px]">
              <Image
                src="/about/a1.png"
                alt="Medical professionals reviewing health insurance claim records"
                fill
                sizes="(max-width: 1024px) 60vw, 500px"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="relative col-span-2 min-h-[180px] overflow-hidden rounded-tr-[3rem] sm:min-h-[210px]">
              <Image
                src="/about/a2.png"
                alt="Healthcare claim documentation and verification"
                fill
                sizes="(max-width: 1024px) 40vw, 350px"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="relative col-span-2 min-h-[180px] overflow-hidden rounded-bl-[3rem] sm:min-h-[210px]">
              <Image
                src="/about/a3.png"
                alt="Optimus investigation and clinical audit team"
                fill
                sizes="(max-width: 1024px) 40vw, 350px"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>

          <div className="absolute -bottom-6 left-4 flex items-center gap-4 rounded-r-2xl bg-optimus-navy px-6 py-4 text-white sm:left-8">
            <div className="text-4xl font-semibold text-white sm:text-5xl">
              2016
            </div>
            <div>
              <p className="text-sm font-semibold">Our foundation</p>
              <p className="mt-0.5 text-xs text-white/65">
                Built on trust and expertise
              </p>
            </div>
          </div>
          <div className="absolute -bottom-6 right-4 z-10 min-w-[230px] rounded-2xl border border-white/60 bg-white/80 px-6 py-4 shadow-lg backdrop-blur-md sm:-right-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={values[activeIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3.5"
              >
                <OptimusCrossIcon />
                <span className="font-display text-xl font-semibold text-optimus-ink sm:text-2xl">
                  {values[activeIndex]}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
