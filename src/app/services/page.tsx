import type { Metadata } from "next";
import { ServicesClient } from "./_ServicesClient";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Cleaning, technicians, living assistance, rental and resale — one trusted team for the whole property.",
};

export default function ServicesPage() {
  return <ServicesClient services={services} />;
}
