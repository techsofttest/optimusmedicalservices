import type { Metadata } from "next";
import { Header } from "@/components/global/Header";
import { PageHero } from "@/components/global/PageHero";
import { Footer } from "@/components/global/Footer";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Optimus Medical Services in Kochi, Kerala for health insurance claims investigation and verification.",
};

export default function ContactPage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <PageHero
        eyebrow="Get in touch"
        title="Let's start a conversation."
        description="Connect with our team to discuss your medical claims investigation and verification requirements."
        image="/hero/contact-hero.jpg"
      />
      <ContactSection />
      <Footer />
    </main>
  );
}
