import type { Metadata } from "next";
import { rentalProperties } from "@/lib/data";
import { PropertyListingClient } from "./_PropertyListingClient";

export const metadata: Metadata = {
  title: "Rental",
  description: "Furnished rental units across five phases of The Esquire development in Phuket.",
};

export default function RentalPage() {
  return <PropertyListingClient properties={rentalProperties} type="rental" />;
}
