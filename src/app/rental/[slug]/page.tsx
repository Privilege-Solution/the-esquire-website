import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { rentalProperties, getPropertyBySlug } from "@/lib/data";
import { PropertyDetailClient } from "./_PropertyDetailClient";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return rentalProperties.map(p => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug("rental", slug);
  if (!property) return {};
  return { title: property.title, description: property.excerpt };
}

export default async function RentalDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyBySlug("rental", slug);
  if (!property) notFound();
  return <PropertyDetailClient property={property} />;
}
