"use client";
import { useState } from "react";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { PropertyCard } from "@/components/sections/PropertyCard";
import { Tag } from "@/components/core/Tag";
import type { Property } from "@/lib/data";
import styles from "./rental.module.css";

interface PropertyListingClientProps {
  properties: Property[];
  type: "rental" | "resale";
}

const config = {
  rental: {
    eyebrow: "Rental · เช่า",
    title: "Properties for rent",
    intro: "Furnished units across five phases of The Esquire development — with cleaning, technician and living services a tap away.",
  },
  resale: {
    eyebrow: "Resale · ขายต่อ",
    title: "Properties for sale",
    intro: "Resale units across the development — staged, photographed and managed viewings through The Esquire.",
  },
};

export function PropertyListingClient({ properties, type }: PropertyListingClientProps) {
  const phases = ["All", ...Array.from(new Set(properties.map(p => p.phase)))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? properties : properties.filter(p => p.phase === filter);
  const meta = config[type];

  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading eyebrow={meta.eyebrow} title={meta.title} intro={meta.intro} />
      </SectionWrapper>

      <SectionWrapper>
        <div className={styles.filters}>
          {phases.map(phase => (
            <Tag key={phase} selected={filter === phase} onClick={() => setFilter(phase)}>
              {phase === "All" ? "All phases" : phase}
            </Tag>
          ))}
        </div>
        <div className={styles.grid}>
          {list.map(p => <PropertyCard key={p.id} property={p} />)}
        </div>
      </SectionWrapper>
    </div>
  );
}
