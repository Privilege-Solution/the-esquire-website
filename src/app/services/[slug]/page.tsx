import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, serviceCategories, getServiceCategoryBySlug } from "@/lib/data";
import { ServiceDetailClient } from "./_ServiceDetailClient";
import { ServicesClient } from "../_ServicesClient";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return [
    ...services.map(s => ({ slug: s.id })),
    ...serviceCategories.map(c => ({ slug: c.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);
  if (category) {
    return {
      title: `${category.en} Services`,
      description: `Professional ${category.en.toLowerCase()} services for Phuket homes.`,
    };
  }
  const service = services.find(s => s.id === slug);
  if (!service) return {};
  return { title: service.name, description: service.tagline };
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);

  if (category) {
    const filtered = services.filter(s => s.category === category.key);
    return <ServicesClient services={filtered} defaultCategory={category.key} />;
  }

  const service = services.find(s => s.id === slug);
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}
