import type { Metadata } from "next";
import { Header } from "@/components/global/Header";
import { PageHero } from "@/components/global/PageHero";
import { Footer } from "@/components/global/Footer";
import { ServicesList } from "@/components/services/ServicesList";
import { ContactBanner } from "@/components/home/ContactBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive health insurance medical claim investigation and verification services across India.",
};

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <PageHero
        eyebrow="Our expertise"
        title="Precision in every claim. Confidence in every decision."
        description="Thorough medical claim investigation and verification solutions tailored for insurers, TPAs, and corporate health plans."
        image="/hero/services-hero.jpg"
      />
      <ServicesList />
      <ContactBanner />
      <Footer />
    </main>
  );
}
