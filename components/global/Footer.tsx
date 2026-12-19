"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden bg-gray-100 text-optimus-ink">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-optimus-green/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-10 lg:px-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Optimus home" className="inline-block">
              <Image
                src="/logo/logo.png"
                alt="Optimus Medical Services"
                width={180}
                height={70}
                className="h-18 w-auto object-contain"
              />
            </a>

            <h3 className="font-display mt-7 text-lg font-semibold text-optimus-ink">
              Want to know more?
            </h3>
            <p className="mt-1.5 text-md leading-6 text-optimus-ink">
              Connect with our team for claims verification &amp; insights.
            </p>

            <div className="mt-6">
              <Button href="#contact" variant="secondary" size="md">
                Get a free quote
              </Button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Services
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><a href="/services#S1" className="transition hover:text-optimus-ink">Insurance Claim</a></li>
              <li><a href="/services#S2" className="transition hover:text-optimus-ink">Vehicle Insurance</a></li>
              <li><a href="/services#S3" className="transition hover:text-optimus-ink">Third Party</a></li>
              <li><a href="/services#S4" className="transition hover:text-optimus-ink">B2B Services</a></li>
              <li><a href="/services#S7" className="transition hover:text-optimus-ink">Bill Verification</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              About
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><a href="#about" className="transition hover:text-optimus-ink">About Us</a></li>
              <li><a href="/about-us" className="transition hover:text-optimus-ink">Our Story</a></li>
              <li><a href="/customer-reviews" className="transition hover:text-optimus-ink">Customer Reviews</a></li>
              <li><a href="#services" className="transition hover:text-optimus-ink">Our Expertise</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Insights
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><a href="#news" className="transition hover:text-optimus-ink">News &amp; Events</a></li>
              <li><a href="/news-and-updates" className="transition hover:text-optimus-ink">Articles</a></li>
              <li><a href="#contact" className="transition hover:text-optimus-ink">Claims Guide</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Engage
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><a href="tel:07559904333" className="transition hover:text-optimus-ink">075599 04333</a></li>
              <li><a href="#contact" className="transition hover:text-optimus-ink">Contact Us</a></li>
              <li className="text-md leading-5 text-optimus-ink">
                Kadavanthra, Kochi, Kerala 682020
              </li>
            </ul>
            

            <div className="mt-7 flex items-center gap-4">
              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Social, index) => (
                <a
                  key={index}
                  href="#contact"
                  aria-label={["Facebook", "Instagram", "LinkedIn"][index]}
                  className="text-optimus-ink/85 transition hover:text-optimus-ink"
                >
                  <Social size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-optimus-ink/10 pt-7 text-sm text-optimus-ink/85 md:flex-row md:items-center">
          <p>
            © {year} Optimus Medical Services | All Rights Reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <a href="/privacy-policy" className="transition hover:text-optimus-ink">
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className="transition hover:text-optimus-ink"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="https://www.techsoftweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-colors hover:underline underline-offset-4"
            >
              Web Design Company Techsoft
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
