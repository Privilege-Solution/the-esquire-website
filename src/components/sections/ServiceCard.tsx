"use client";
import Link from "next/link";
import { Card } from "@/components/core/Card";
import { Badge } from "@/components/core/Badge";
import { Button } from "@/components/core/Button";
import type { Service } from "@/lib/data";
import styles from "./ServiceCard.module.css";

export interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={`/services/${service.id}`} style={{ textDecoration: "none" }}>
      <Card image={service.image} imageAlt={service.name} imageHeight={210} interactive>
        <div className={styles.meta}>
          <div className={styles.metaLeft}>
            <span className="eyebrow">{service.category}</span>
            {service.tag && <Badge tone="brand" subtle={false}>{service.tag}</Badge>}
          </div>
          <Badge tone="neutral">{service.duration}</Badge>
        </div>
        <h3 className={styles.name}>{service.name}</h3>
        <p className={styles.tagline}>{service.tagline}</p>
        <div className={styles.footer}>
          <span className={styles.price}>{service.price}</span>
          <Button variant="link" iconRight={<span>→</span>}>Details</Button>
        </div>
      </Card>
    </Link>
  );
}
