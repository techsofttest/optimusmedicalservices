"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";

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

const services = [
  {
    number: "01",
    title: "Cashless and Reimbursement Claims",
    description:
      "We streamline the verification process for both cashless and reimbursement claims, ensuring accuracy in medical expenses and policy coverage, helping insurers process claims efficiently and fairly.",
    icon: ClaimsIcon,
  },
  {
    number: "02",
    title: "Retail Policy",
    description:
      "Designed for individuals and families, our Retail Policy verification ensures policyholders receive rightful benefits by validating submitted claims against policy terms and medical records.",
    icon: RetailPolicyIcon,
  },
  {
    number: "03",
    title: "Group Policy",
    description:
      "Our Group Policy verification service ensures accurate claim processing for corporate and employee health insurance plans, preventing discrepancies and safeguarding insurers from fraudulent claims.",
    icon: GroupPolicyIcon,
  },
  {
    number: "04",
    title: "Personal Accident Policy",
    description:
      "We conduct in-depth investigations for Personal Accident Policy claims, verifying accident details, medical reports, and supporting documents to ensure legitimate claim settlements.",
    icon: AccidentPolicyIcon,
  },
  {
    number: "05",
    title: "Critical Illness Policy",
    description:
      "Our Critical Illness Policy verification service confirms diagnosis authenticity and treatment requirements, ensuring compliance with policy terms for fair claim payouts.",
    icon: CriticalIllnessIcon,
  },
  {
    number: "06",
    title: "SME Verification",
    description:
      "We offer comprehensive SME verification services to validate business details, employee coverage, and claim legitimacy for small and medium enterprises, ensuring transparency in policy benefits.",
    icon: SmeVerificationIcon,
  },
  // {
  //   number: "07",
  //   title: "Bill Verification",
  //   description:
  //     "A focused verification process to review medical billing details and supporting documentation, helping ensure accuracy and transparency in health insurance claim assessments.",
  //   icon: FileSearch,
  // },
];

export function Services() {
  return (
    <section id="services" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={14} className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our expertise"
            title="Precision in every claim. Confidence in every decision."
          />
          <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-optimus-muted">
              Ensuring the authenticity of health insurance claims, our Health
              Claims Investigation service thoroughly verifies medical documents,
              treatment details, and claimant history to detect fraud and ensure
              fair claim settlements.
            </p>
            <a
              href="/services"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-optimus-ink transition hover:gap-5"
            >
              View all services
              <ArrowUpRight size={18} />
            </a>
          </div>
        </ScrollParallax>

        <ScrollParallax offset={22}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <a
                  key={service.number}
                  href={`/services#S${index + 1}`}
                  className={`service-card group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/40 p-6 text-optimus-ink ${index === 6 ? "md:col-span-2 lg:col-span-1" : ""
                    }`}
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
                      {service.title}
                    </h3>
                    <p className="mt-0 max-h-0 translate-y-4 overflow-hidden text-sm leading-6 text-optimus-muted opacity-0 transition-all duration-300 group-hover:mt-2.5 group-hover:max-h-40 group-hover:translate-y-0 group-hover:opacity-100">
                      {service.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
