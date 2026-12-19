import { ArrowRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { newsData } from "@/data/news";

export function NewsGrid() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newsData.map((article) => (
            <a
              key={article.slug}
              href={`/news-and-updates/${article.slug}`}
              className="article-card group block overflow-hidden rounded-3xl border border-optimus-ink/10 bg-optimus-paper"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div
                  className="article-image absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${article.image}')` }}
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="font-display mt-2.5 text-base font-semibold leading-snug text-optimus-ink transition group-hover:text-optimus-blue">
                  {article.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-optimus-ink">
                  Read article
                  <ArrowRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
