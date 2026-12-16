import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { CompanyScale } from "@/components/home/CompanyScale";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Reviews } from "@/components/home/Reviews";
import { News } from "@/components/home/News";
import { ContactBanner } from "@/components/home/ContactBanner";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />
      <Hero />
      <About />
      <Services />
      <CompanyScale />
      <TrustStrip />
      <Reviews />
      <News />
      <ContactBanner />
      <Footer />
    </main>
  );
}
