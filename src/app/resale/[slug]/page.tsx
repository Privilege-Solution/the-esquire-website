import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resaleProperties, getPropertyBySlug } from "@/lib/data";
import { PropertyDetailClient } from "../../rental/[slug]/_PropertyDetailClient";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return resaleProperties.map(p => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug("resale", slug);
  if (!property) return {};
  return { title: property.title, description: property.excerpt };
}

export default async function ResaleDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyBySlug("resale", slug);
  if (!property) notFound();
  return <PropertyDetailClient property={property} />;
}
