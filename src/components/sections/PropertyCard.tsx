"use client";
import Link from "next/link";
import { Card } from "@/components/core/Card";
import { Badge } from "@/components/core/Badge";
import { Button } from "@/components/core/Button";
import type { Property } from "@/lib/data";
import styles from "./PropertyCard.module.css";

export interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const basePath = property.type === "rental" ? "/rental" : "/resale";
  const bedsLabel = property.beds === 0 ? "Studio" : `${property.beds} bed`;

  return (
    <Link href={`${basePath}/${property.id}`} style={{ textDecoration: "none" }}>
      <Card image={property.image} imageAlt={property.title} imageHeight={220} interactive>
        <div className={styles.meta}>
          <span className="eyebrow">{property.phase}</span>
          {property.tag && <Badge tone="brand" subtle={false}>{property.tag}</Badge>}
        </div>
        <h3 className={styles.name}>{property.title}</h3>
        <p className={styles.tagline}>{property.tagline}</p>
        <div className={styles.stats}>
          <Badge tone="neutral">{bedsLabel}</Badge>
          <Badge tone="neutral">{property.baths} bath</Badge>
          <Badge tone="neutral">{property.size}</Badge>
        </div>
        <div className={styles.footer}>
          <span className={styles.price}>{property.price}</span>
          <Button variant="link" iconRight={<span>→</span>}>View details</Button>
        </div>
      </Card>
    </Link>
  );
}
