import type { ReactNode } from "react";
import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  rightSlot?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[540px] items-end overflow-hidden bg-optimus-navy pb-14 pt-36 text-white sm:min-h-[620px] sm:pb-16 sm:pt-44">
      {image && (
        <>
          <Image
            src={image}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-r from-optimus-navy/95 via-optimus-navy/70 to-optimus-navy/25" /> */}
        </>
      )}
      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:px-14">
        <div className="max-w-3xl">
          <h1 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
            {description}
          </p>
        </div>
        {rightSlot && <div className="hidden shrink-0 lg:block">{rightSlot}</div>}
      </div>
    </section>
  );
}
