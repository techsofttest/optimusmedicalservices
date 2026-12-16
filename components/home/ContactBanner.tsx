import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

export function ContactBanner() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl lg:col-span-4">
            <Image
              src="/cta/c1.png"
              alt="Connect with Optimus Medical Services"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          <div className="relative flex items-center overflow-hidden rounded-3xl bg-optimus-blue p-10 sm:p-14 lg:col-span-8">
            <div className="absolute -right-20 -top-40 size-[500px] rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-28 size-[350px] rounded-full border border-white/10" />

            <div className="relative flex w-full flex-col justify-between gap-10 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="section-kicker mb-4 !text-white">
                  Let's start a conversation
                </p>
                <h2 className="font-display text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Get answers to all your questions.
                </h2>
                <p className="mt-5 text-sm leading-6 text-white/80">
                  Connect with our team to discuss your medical claims
                  investigation and verification requirements.
                </p>
              </div>

              <Button href="tel:07559904333" variant="primary" size="lg" className="shrink-0">
                Let's connect
              </Button>
            </div>
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
