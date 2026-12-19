export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  process: { step: string; detail: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "cashless-and-reimbursement-claims",
    number: "01",
    title: "Cashless and Reimbursement Claims",
    shortDescription:
      "We streamline the verification process for both cashless and reimbursement claims, ensuring accuracy in medical expenses and policy coverage, helping insurers process claims efficiently and fairly.",
    overview:
      "Our Cashless and Reimbursement Claims investigation service is designed to give health insurers and TPAs complete clarity before claim settlement. Our medical panel and field investigators verify hospitalization authenticity, clinical necessity, tariff compliance, and billing accuracy.",
    highlights: [
      "Hospitalization & admission authenticity verification",
      "Indoor case papers (ICP) and clinical notes audit",
      "Line-by-line tariff and pharmacy bill reconciliation",
      "Treating doctor and patient statement verification",
      "Pre-existing disease (PED) and policy exclusion checks",
    ],
    process: [
      {
        step: "Case Intake & Triage",
        detail: "Claim documents and policy terms are reviewed by our medical desk within hours of assignment.",
      },
      {
        step: "Field & Hospital Verification",
        detail: "Trained investigators visit the hospital and claimant to validate records, labs, and stay duration.",
      },
      {
        step: "Clinical Panel Audit",
        detail: "Proficient doctors cross-check diagnosis, line of treatment, and billing against standard medical protocols.",
      },
      {
        step: "Actionable Final Report",
        detail: "A structured, evidence-backed report is delivered to support fast, fair claim settlement.",
      },
    ],
  },
  {
    slug: "retail-policy",
    number: "02",
    title: "Retail Policy",
    shortDescription:
      "Designed for individuals and families, our Retail Policy verification ensures policyholders receive rightful benefits by validating submitted claims against policy terms and medical records.",
    overview:
      "Retail health policies require careful balance between protecting genuine policyholders and identifying misrepresentation. We verify individual and family floater claims with empathy, clinical rigor, and strict adherence to policy terms.",
    highlights: [
      "Proposal form vs. medical history cross-verification",
      "Diagnostic, lab, and imaging report authentication",
      "Day-care procedure and domiciliary claim validation",
      "Verification of waiting periods and sub-limits",
      "Timely turnaround to support policyholder satisfaction",
    ],
    process: [
      {
        step: "Policy & Proposal Review",
        detail: "We examine policy inception dates, waiting periods, and declared medical history.",
      },
      {
        step: "Medical Record Collection",
        detail: "Our team gathers and authenticates discharge summaries, prescriptions, and lab reports.",
      },
      {
        step: "Clinical Validation",
        detail: "Doctors evaluate whether the treatment aligns with the claimed diagnosis and policy coverage.",
      },
      {
        step: "Clear Recommendation",
        detail: "We provide a concise, defensible summary for your claims adjudication team.",
      },
    ],
  },
  {
    slug: "group-policy",
    number: "03",
    title: "Group Policy",
    shortDescription:
      "Our Group Policy verification service ensures accurate claim processing for corporate and employee health insurance plans, preventing discrepancies and safeguarding insurers from fraudulent claims.",
    overview:
      "Corporate and group health plans handle high claim volumes across diverse geographies. Optimus Medical Services provides scalable, consistent verification that protects corporate loss ratios while keeping employee claim experiences smooth.",
    highlights: [
      "Employee & dependent eligibility verification",
      "High-value corporate claim & maternity/floater audits",
      "Network hospital billing & package rate compliance",
      "Detection of duplicate or inflated group claims",
      "Pan-India coverage across 16+ states",
    ],
    process: [
      {
        step: "Employer & Member Check",
        detail: "Confirm active employment, dependent enrollment, and group policy endorsements.",
      },
      {
        step: "Hospital & Billing Audit",
        detail: "Validate agreed corporate tariffs, room-rent caps, and itemized consumables.",
      },
      {
        step: "Pattern & Anomaly Screening",
        detail: "Identify repeat outliers or suspicious billing patterns across locations.",
      },
      {
        step: "Consolidated Reporting",
        detail: "Deliver standardized reports tailored for corporate TPA and insurer workflows.",
      },
    ],
  },
  {
    slug: "personal-accident-policy",
    number: "04",
    title: "Personal Accident Policy",
    shortDescription:
      "We conduct in-depth investigations for Personal Accident Policy claims, verifying accident details, medical reports, and supporting documents to ensure legitimate claim settlements.",
    overview:
      "Personal Accident claims—including accidental death, permanent total/partial disability, and temporary disability—require thorough factual and medical corroboration. Our investigators reconstruct incident timelines and verify clinical disability assessments.",
    highlights: [
      "FIR, panchnama, and police record verification",
      "Post-mortem, MLC, and forensic report review",
      "Disability certificate & clinical impairment validation",
      "Witness, employer, and scene verification",
      "Exclusion checks (intoxication, self-inflicted, hazardous activity)",
    ],
    process: [
      {
        step: "Incident & Legal Record Check",
        detail: "Verify FIR, MLC register entries, and official accident documentation.",
      },
      {
        step: "Field & Witness Investigation",
        detail: "Conduct on-ground inquiries with witnesses, local authorities, and employers.",
      },
      {
        step: "Medical Causation Review",
        detail: "Our doctors assess whether injuries or disability directly resulted from the reported accident.",
      },
      {
        step: "Comprehensive Dossier",
        detail: "Submit a complete, court-ready investigation file with supporting evidence.",
      },
    ],
  },
  {
    slug: "critical-illness-policy",
    number: "05",
    title: "Critical Illness Policy",
    shortDescription:
      "Our Critical Illness Policy verification service confirms diagnosis authenticity and treatment requirements, ensuring compliance with policy terms for fair claim payouts.",
    overview:
      "Critical Illness policies pay lump-sum benefits upon specific, severe diagnoses. Our specialist medical panel verifies histopathology, imaging, specialist consultations, and survival-period criteria to ensure exact compliance with policy definitions.",
    highlights: [
      "Histopathology, biopsy, and oncology report verification",
      "Cardiac, stroke, and organ-failure criteria validation",
      "Diagnostic lab and tertiary-center record authentication",
      "Pre-policy symptom and nondisclosure investigation",
      "Survival period and severity-threshold confirmation",
    ],
    process: [
      {
        step: "Definition Mapping",
        detail: "Match the claimed condition against the exact clinical criteria in the policy wording.",
      },
      {
        step: "Diagnostic Authentication",
        detail: "Verify lab slides, imaging, and specialist reports directly with issuing centers.",
      },
      {
        step: "Medical History Audit",
        detail: "Check prior consultations to rule out pre-existing or undisclosed conditions.",
      },
      {
        step: "Specialist Sign-Off",
        detail: "Deliver a physician-reviewed report confirming eligibility.",
      },
    ],
  },
  {
    slug: "sme-verification",
    number: "06",
    title: "SME Verification",
    shortDescription:
      "We offer comprehensive SME verification services to validate business details, employee coverage, and claim legitimacy for small and medium enterprises, ensuring transparency in policy benefits.",
    overview:
      "Small and Medium Enterprise (SME) health policies can be vulnerable to ghost employees or misrepresented business operations. We verify business existence, payroll/attendance records, and claimant employment before claim approval.",
    highlights: [
      "Business registration, GST, and physical premise verification",
      "Employee muster roll and payroll cross-checking",
      "Verification of sudden additions or mid-term endorsements",
      "Claimant identity and hospitalization corroboration",
      "Protection against fictitious group enrollments",
    ],
    process: [
      {
        step: "Business Entity Check",
        detail: "Validate registration documents, GST filings, and active operations at the registered address.",
      },
      {
        step: "Employment Verification",
        detail: "Cross-check attendance logs, salary records, and joining dates for the claimant.",
      },
      {
        step: "Medical Claim Audit",
        detail: "Verify the underlying hospitalization and treatment records.",
      },
      {
        step: "Risk & Compliance Report",
        detail: "Provide a clear verdict on both entity genuineness and claim validity.",
      },
    ],
  },
  // {
  //   slug: "bill-verification",
  //   number: "07",
  //   title: "Bill Verification",
  //   shortDescription:
  //     "A focused verification process to review medical billing details and supporting documentation, helping ensure accuracy and transparency in health insurance claim assessments.",
  //   overview:
  //     "Inflated tariffs, unbundled packages, and non-payable consumables can significantly impact claim payouts. Our Bill Verification service performs granular audits of hospital invoices, pharmacy bills, and implant stickers.",
  //   highlights: [
  //     "Itemized hospital bill & final invoice reconciliation",
  //     "Pharmacy, implant, and consumable authenticity checks",
  //     "Verification against hospital tariff cards & GIPSA/PPN rates",
  //     "Detection of duplicate billing or unapproved charges",
  //     "Clear breakdown of payable vs. non-payable items",
  //   ],
  //   process: [
  //     {
  //       step: "Invoice & Tariff Intake",
  //       detail: "Collect itemized bills, receipts, and applicable network tariff agreements.",
  //     },
  //     {
  //       step: "Hospital & Pharmacy Cross-Check",
  //       detail: "Verify high-value consumables, implants, and pharmacy batches with issuing vendors.",
  //     },
  //     {
  //       step: "Line-Item Audit",
  //       detail: "Flag discrepancies, duplicate entries, and non-medical expenses.",
  //     },
  //     {
  //       step: "Audit Summary",
  //       detail: "Deliver an itemized reconciliation sheet ready for claims settlement.",
  //     },
  //   ],
  // },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
