import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { NewsDetailHero } from "@/components/news/NewsDetailHero";
import { NewsDetailContent } from "@/components/news/NewsDetailContent";
import { getNewsBySlug, newsData } from "@/data/news";

export function generateStaticParams() {
  return newsData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

async function NewsDetailView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <NewsDetailHero
        category={article.category}
        date={article.date}
        title={article.title}
        description={article.excerpt}
      />
      <NewsDetailContent article={article} />
    </>
  );
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="overflow-hidden">
      <Header />
      <Suspense fallback={null}>
        <NewsDetailView params={params} />
      </Suspense>
      <Footer />
    </main>
  );
}
