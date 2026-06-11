"use client";
import { useState } from "react";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Tag } from "@/components/core/Tag";
import type { Service } from "@/lib/data";
import styles from "./services.module.css";

export function ServicesClient({ services }: { services: Service[] }) {
  const cats = ["All", ...Array.from(new Set(services.map(s => s.category)))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? services : services.filter(s => s.category === filter);

  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading
          eyebrow="Services · บริการ"
          title="Everything your home needs"
          intro="Cleaning, technicians, living assistance, rental and resale — one trusted team for the whole property. Choose a category, or book a service directly."
        />
      </SectionWrapper>

      <SectionWrapper>
        <div className={styles.filters}>
          {cats.map(c => (
            <Tag key={c} selected={filter === c} onClick={() => setFilter(c)}>{c}</Tag>
          ))}
        </div>
        <div className={styles.grid}>
          {list.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      </SectionWrapper>
    </div>
  );
}
