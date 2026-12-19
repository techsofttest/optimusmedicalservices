import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceStickyCard } from "@/components/services/ServiceStickyCard";
import { RelatedServices } from "@/components/services/RelatedServices";
import type { ServiceItem } from "@/data/services";

export function ServiceDetailContent({ service }: { service: ServiceItem }) {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="space-y-12 lg:col-span-8">
            <div>
              <p className="section-kicker mb-2 text-optimus-muted">Overview</p>
              <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                How we verify {service.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-optimus-muted sm:text-base">
                {service.overview}
              </p>
            </div>

            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              <Image
                src="/about/a1.png"
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <div className="border-t border-optimus-ink/10 pt-10">
              <p className="section-kicker mb-2 text-optimus-muted">
                Verification scope
              </p>
              <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                What we audit &amp; validate
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-optimus-green-light text-optimus-ink">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-6 text-optimus-ink sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-optimus-ink/10 pt-10">
              <p className="section-kicker mb-2 text-optimus-muted">
                Our workflow
              </p>
              <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                Step-by-step investigation process
              </h2>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {service.process.map((item, idx) => (
                  <div key={item.step}>
                    <span className="font-editorial text-2xl font-semibold text-optimus-blue">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display mt-1.5 text-base font-semibold text-optimus-ink">
                      {item.step}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-optimus-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ServiceStickyCard title={service.title} />
        </div>
      </section>

      <RelatedServices currentSlug={service.slug} />
    </>
  );
}
