import type { Metadata } from "next";
import { Header } from "@/components/global/Header";
import { PageHero } from "@/components/global/PageHero";
import { Footer } from "@/components/global/Footer";
import { AboutPillars } from "@/components/about/AboutPillars";
import { About } from "@/components/home/About";
import { CompanyScale } from "@/components/home/CompanyScale";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ContactBanner } from "@/components/home/ContactBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 2016, Optimus Medical Services specializes in health insurance medical claim investigations across 16+ states in India.",
};

export default function AboutUsPage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <PageHero
        eyebrow="The Optimus story"
        title="Investigating. Protecting. Delivering Truth."
        description="Established in 2016 in Kerala, Optimus Medical Services has grown into a trusted partner for health insurance medical claim investigations and verification across India."
        image="/hero/about-hero.jpg"
      />
      <About showReadMore={false} />
      <AboutPillars />
      <CompanyScale />
      <TrustStrip />
      <ContactBanner />
      <Footer />
    </main>
  );
}
