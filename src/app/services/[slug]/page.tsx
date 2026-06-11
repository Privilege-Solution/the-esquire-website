import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import { ServiceDetailClient } from "./_ServiceDetailClient";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return services.map(s => ({ slug: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(s => s.id === slug);
  if (!service) return {};
  return { title: service.name, description: service.tagline };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(s => s.id === slug);
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}
