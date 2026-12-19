import type { Metadata } from "next";
import { Header } from "@/components/global/Header";
import { PageHero } from "@/components/global/PageHero";
import { Footer } from "@/components/global/Footer";
import { NewsGrid } from "@/components/news/NewsGrid";
import { ContactBanner } from "@/components/home/ContactBanner";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Perspectives on medical claims, insurance investigation, and the evolving healthcare landscape.",
};

export default function NewsAndUpdatesPage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <PageHero
        eyebrow="Knowledge and insights"
        title="News & Updates."
        description="Perspectives on medical claims, insurance investigation, and the evolving healthcare landscape."
        image="/hero/news-hero.jpg"
      />
      <NewsGrid />
      <ContactBanner />
      <Footer />
    </main>
  );
}
