import type { Metadata } from "next";
import { resaleProperties } from "@/lib/data";
import { PropertyListingClient } from "../rental/_PropertyListingClient";

export const metadata: Metadata = {
  title: "Resale",
  description: "Resale properties across The Esquire development — staged, photographed and managed by The Esquire.",
};

export default function ResalePage() {
  return <PropertyListingClient properties={resaleProperties} type="resale" />;
}
