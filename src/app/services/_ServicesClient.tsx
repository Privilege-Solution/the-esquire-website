"use client";
import { useState } from "react";
import Link from "next/link";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Tag } from "@/components/core/Tag";
import { serviceCategories, type Service, type ServiceCategory } from "@/lib/data";
import styles from "./services.module.css";

interface ServicesClientProps {
  services: Service[];
  defaultCategory?: ServiceCategory;
  showCategoryOverview?: boolean;
}

export function ServicesClient({ services, defaultCategory, showCategoryOverview }: ServicesClientProps) {
  const cats = ["All", ...Array.from(new Set(services.map(s => s.category)))];
  const [filter, setFilter] = useState(defaultCategory ?? "All");
  const list = filter === "All" ? services : services.filter(s => s.category === filter);

  const categoryMeta = defaultCategory
    ? serviceCategories.find(c => c.key === defaultCategory)
    : undefined;

  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading
          eyebrow={categoryMeta ? `${categoryMeta.en} · ${categoryMeta.th}` : "Services · บริการ"}
          title={categoryMeta ? `${categoryMeta.en} services` : "Everything your home needs"}
          intro={
            categoryMeta
              ? `Professional ${categoryMeta.en.toLowerCase()} services for Phuket homes — book directly or enquire for a custom plan.`
              : "Cleaning, technicians and living assistance — one trusted team for the whole property. Choose a category, or book a service directly."
          }
        />
        {defaultCategory && (
          <p className={styles.breadcrumb}>
            <Link href="/services">All services</Link>
            <span aria-hidden> / </span>
            <span>{categoryMeta?.en}</span>
          </p>
        )}
      </SectionWrapper>

      {showCategoryOverview && (
        <SectionWrapper>
          <div className={styles.categoryGrid}>
            {serviceCategories.map(cat => (
              <Link key={cat.slug} href={`/services/${cat.slug}`} className={styles.categoryCard}>
                <span className="eyebrow">{cat.en}</span>
                <span className={styles.categoryTh}>{cat.th}</span>
                <span className={styles.categoryCount}>
                  {services.filter(s => s.category === cat.key).length} services
                </span>
              </Link>
            ))}
          </div>
        </SectionWrapper>
      )}

      <SectionWrapper tint={showCategoryOverview ? "var(--surface-tint)" : undefined}>
        {!defaultCategory && (
          <div className={styles.filters}>
            {cats.map(c => (
              <Tag key={c} selected={filter === c} onClick={() => setFilter(c)}>{c}</Tag>
            ))}
          </div>
        )}
        <div className={styles.grid}>
          {list.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      </SectionWrapper>
    </div>
  );
}
