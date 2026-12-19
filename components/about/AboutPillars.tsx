import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

const pillars = [
  {
    title: "Integrity & Compliance",
    description:
      "Every investigation follows strict regulatory, clinical, and ethical standards so insurers and policyholders receive unbiased, verifiable facts.",
  },
  {
    title: "Medical Panel & Field Network",
    description:
      "Our 30–35 proficient doctors and 150–200 field investigators collaborate to validate hospital records, treatment protocols, and claimant history.",
  },
  {
    title: "Pan-India Reach",
    description:
      "From our roots in Kerala, we have expanded to 29 insurance partnerships and coverage across 16+ states with a decade of domain experience.",
  },
];

export function AboutPillars() {
  return (
    <section className="relative overflow-hidden bg-optimus-paper py-20 sm:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-t border-optimus-ink/15 pt-6">
              <h3 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-optimus-ink/85">
                {pillar.description}
              </p>
            </div>
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
