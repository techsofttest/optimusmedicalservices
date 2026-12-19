import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ServiceStickyCard } from "@/components/services/ServiceStickyCard";
import { newsData, type NewsArticle } from "@/data/news";

export function NewsDetailContent({ article }: { article: NewsArticle }) {
  const relatedArticles = newsData
    .filter((item) => item.slug !== article.slug)
    .slice(0, 4);

  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="space-y-10 lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-5">
              {article.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-7 text-optimus-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-optimus-ink/10 pt-10">
              <p className="section-kicker mb-2 text-optimus-muted">
                Key takeaways
              </p>
              <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                What this means for claims verification
              </h2>
              <ul className="mt-6 space-y-3.5">
                {article.keyTakeaways.map((item) => (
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
          </div>

          <ServiceStickyCard title="Claims Verification" />
        </div>
      </section>

      <section className="border-t border-optimus-ink/10 bg-optimus-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker mb-2 text-optimus-muted">
                Keep reading
              </p>
              <h2 className="font-display text-2xl font-semibold text-optimus-blue sm:text-3xl">
                More news &amp; updates
              </h2>
            </div>
            <a
              href="/news-and-updates"
              className="inline-flex items-center gap-2 text-sm font-semibold text-optimus-ink transition hover:gap-3"
            >
              View all articles
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedArticles.map((other) => (
              <a
                key={other.slug}
                href={`/news-and-updates/${other.slug}`}
                className="group block overflow-hidden rounded-3xl border border-optimus-ink/10 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${other.image}')` }}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
                    <span>{other.category}</span>
                    <span>{other.date}</span>
                  </div>
                  <h3 className="font-display mt-2.5 text-base font-semibold leading-snug text-optimus-ink transition group-hover:text-optimus-blue">
                    {other.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
