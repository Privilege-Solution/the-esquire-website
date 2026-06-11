import type { Metadata } from "next";
import { ServicesClient } from "./_ServicesClient";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Cleaning, technicians and living assistance — one trusted team for the whole property.",
};

export default function ServicesPage() {
  return <ServicesClient services={services} showCategoryOverview />;
}
