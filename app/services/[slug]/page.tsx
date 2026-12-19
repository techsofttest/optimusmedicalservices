import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { ServiceDetailHero } from "@/components/services/ServiceDetailHero";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { getServiceBySlug, servicesData } from "@/data/services";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

async function ServiceDetailView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceDetailHero
        number={service.number}
        title={service.title}
        description={service.shortDescription}
      />
      <ServiceDetailContent service={service} />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="overflow-hidden">
      <Header />
      <Suspense fallback={null}>
        <ServiceDetailView params={params} />
      </Suspense>
      <Footer />
    </main>
  );
}
