import type { Metadata } from "next";
import { Header } from "@/components/global/Header";
import { PageHero } from "@/components/global/PageHero";
import { Footer } from "@/components/global/Footer";
import { ReviewsGrid } from "@/components/reviews/ReviewsGrid";
import { ContactBanner } from "@/components/home/ContactBanner";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Hear from insurance partners and TPAs who trust Optimus Medical Services for medical claims verification.",
};

export default function CustomerReviewsPage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <PageHero
        eyebrow="Client experiences"
        title="Hear from those who trust us."
        description="Discover how Optimus Medical Insurance Investigation Services has delivered reliability, accuracy, and peace of mind to our valued clients."
        image="/hero/reviews-hero.jpg"
      />
      <ReviewsGrid />
      <ContactBanner />
      <Footer />
    </main>
  );
}
