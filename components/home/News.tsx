"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const articles = [
  {
    title:
      "Unmasking Insurance Fraud: How Investigation Agencies Safeguard Healthcare Systems",
    date: "27 Aug 2021",
    category: "Insurance Investigation",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1100&q=85",
    href: "https://optimusmedicalservices.com/exploring-atlantas-modern-homes/",
  },
  {
    title:
      "Red Flags in Medical Claims: Key Warning Signs Investigators Look For",
    date: "27 Aug 2021",
    category: "Medical Claims",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1100&q=85",
    href: "https://optimusmedicalservices.com/green-interior-design-inspiration/",
  },
  {
    title:
      "The Role of Technology in Medical Insurance Investigations",
    date: "27 Aug 2021",
    category: "Healthcare Technology",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85",
    href: "https://optimusmedicalservices.com/collar-brings-back-coffee-brewing-ritual/",
  },
  {
    title:
      "Clinical Documentation Audits: Ensuring Fair & Accurate Claim Settlements",
    date: "14 Sep 2021",
    category: "Claim Audits",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1100&q=85",
    href: "/news-and-updates",
  },
];

export function News() {
  return (
    <section id="news" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Knowledge and insights"
            title="Latest updates."
          />
          <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-optimus-muted">
              Perspectives on medical claims, insurance investigation and the
              evolving healthcare landscape.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, index) => (
            <motion.a
              key={article.title}
              href={article.href}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="article-card group block"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-optimus-blue-light">
                <div
                  className="article-image absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${article.image}')` }}
                />
              </div>

              <div className="px-1 pt-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-optimus-ink transition group-hover:text-optimus-muted">
                  {article.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-optimus-ink">
                  Continue reading
                  <ArrowRight size={16} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-18 flex justify-center">
          <Button href="/news-and-updates" variant="secondary" size="md">
            Read more
          </Button>
        </div>
      </div>
    </section>
  );
}
