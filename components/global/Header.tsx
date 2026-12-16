"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, PhoneCall, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const navigation = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "News & Events", href: "#news" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Contact Us", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-optimus-ink/95 px-5 py-3.5 shadow-lg backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-10">
            <a
              href="#home"
              aria-label="Optimus Medical Services home"
              className="relative z-50 flex items-center"
            >
              <Image
                src="/logo/logo.png"
                alt="Optimus Medical Services"
                width={180}
                height={70}
                priority
                className="h-11 w-auto object-contain sm:h-12"
              />
            </a>

            <nav className="hidden items-center gap-7 lg:flex">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="nav-link text-sm font-semibold !text-white transition hover:!text-white/80"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="tel:07559904333"
              className="group flex items-center gap-3 rounded-xl border border-white/15 px-3 py-1.5 transition hover:border-white/30 hover:bg-white/10 pr-3"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-optimus-green text-white transition-transform duration-200 group-hover:scale-105">
                <PhoneCall size={15} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold text-white">
                  075599 04333
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-white/70">
                  We are online 24/7
                </span>
              </span>
            </a>

            <Button href="#contact" variant="primary" size="md">
              Get a free quote
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="relative z-50 flex size-11 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute left-0 right-0 top-full overflow-hidden bg-white shadow-lg lg:hidden"
            >
              <div className="flex flex-col px-6 pb-7 pt-3">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.label}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-optimus-blue-light py-4 text-base font-semibold text-optimus-ink"
                  >
                    {item.label}
                  </motion.a>
                ))}
                <Button
                  href="#contact"
                  variant="primary"
                  size="md"
                  onClick={() => setOpen(false)}
                  className="mt-6 w-full"
                >
                  Get a free quote
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
