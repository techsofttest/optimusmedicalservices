"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";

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
  {
    quote:
      "Optimus consistently delivers well-structured, evidence-backed reports that help us resolve high-value cashless claims with complete confidence.",
    person: "Suresh Iyer",
    company: "Tata AIG General Insurance",
  },
  {
    quote:
      "Their medical panel's clinical acumen and fast turnaround have made a measurable difference in our pre-authorization verification workflow.",
    person: "Ananya Verma",
    company: "ManipalCigna Health",
  },
  {
    quote:
      "Reliable ground verification even in tier-2 and tier-3 towns. Their field team is thorough, professional, and always on schedule.",
    person: "Karthik Subramanian",
    company: "Aditya Birla Health",
  },
  {
    quote:
      "Their bill verification audits catch billing discrepancies early, protecting both our policyholders and our loss ratios.",
    person: "Neha Kulkarni",
    company: "SBI General Insurance",
  },
  {
    quote:
      "For critical illness and personal accident claims, Optimus provides clear, defensible dossiers that stand up to every compliance check.",
    person: "Rohan Deshmukh",
    company: "Reliance General Insurance",
  },
  {
    quote:
      "A dependable partner for SME and group policy verifications across multiple states—consistent quality and transparent communication.",
    person: "Lakshmi Pillai",
    company: "Cholamandalam MS",
  },
];

export function ReviewsGrid() {
  const [visibleCount, setVisibleCount] = useState(8);
  const visibleReviews = testimonials.slice(0, visibleCount);
  const hasMore = visibleCount < testimonials.length;

  return (
    <section className="relative overflow-hidden bg-optimus-paper py-20 sm:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-4">
          {visibleReviews.map((review, index) => (
            <div
              key={review.person}
              className={`flex h-full flex-col justify-between rounded-3xl border border-optimus-ink/10 bg-white p-6 ${
                index % 4 === 1
                  ? "lg:translate-y-8"
                  : index % 4 === 2
                    ? "lg:translate-y-16"
                    : index % 4 === 3
                      ? "lg:translate-y-24"
                      : ""
              }`}
            >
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
                  <p className="text-xs text-optimus-muted">{review.company}</p>
                </div>
              </div>
            </div>
          ))}
        </ScrollParallax>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setVisibleCount((prev) => prev + 4)}
            >
              Read more
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
