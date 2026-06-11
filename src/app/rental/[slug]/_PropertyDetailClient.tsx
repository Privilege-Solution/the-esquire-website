"use client";
import { Button } from "@/components/core/Button";
import { Badge } from "@/components/core/Badge";
import { Divider } from "@/components/core/Divider";
import type { Property } from "@/lib/data";
import styles from "./property-detail.module.css";

export function PropertyDetailClient({ property }: { property: Property }) {
  const basePath = property.type === "rental" ? "/rental" : "/resale";
  const topic = property.type === "rental" ? "Rental enquiry" : "Resale enquiry";
  const bedsLabel = property.beds === 0 ? "Studio" : `${property.beds} bed`;

  return (
    <div>
      <div className={styles.hero}>
        <img src={property.image} alt={property.title} className={styles.heroImg} />
        <div className={styles.heroScrim} />
        <div className={styles.heroContent}>
          <span className="eyebrow" style={{ color: "var(--teal-100)" }}>{property.phase}</span>
          <h1 className={styles.heroTitle}>{property.title}</h1>
          <p className={styles.heroTagline}>{property.tagline}</p>
        </div>
      </div>

      <div className={styles.layout}>
        <article className={styles.article}>
          <div className={styles.meta}>
            <Badge tone="neutral">{bedsLabel}</Badge>
            <Badge tone="neutral">{property.baths} bath</Badge>
            <Badge tone="neutral">{property.size}</Badge>
            {property.tag && <Badge tone="brand" subtle={false}>{property.tag}</Badge>}
          </div>
          <p className={styles.blurb}>{property.blurb}</p>

          {property.gallery && property.gallery.length > 1 && (
            <>
              <Divider />
              <h3 className={styles.includesTitle}>Gallery</h3>
              <div className={styles.gallery}>
                {property.gallery.map((src, i) => (
                  <img key={i} src={src} alt={`${property.title} view ${i + 1}`} className={styles.galleryImg} />
                ))}
              </div>
            </>
          )}

          <Divider />
          <h3 className={styles.includesTitle}>Features</h3>
          <ul className={styles.includes}>
            {property.features.map(item => (
              <li key={item} className={styles.includesItem}>
                <span className={styles.checkmark}>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <aside className={styles.aside}>
          <div className={styles.bookCard}>
            <div className={styles.bookPrice}>{property.price}</div>
            <div className={styles.bookDuration}>{property.phase}</div>
            <Divider />
            <p className={styles.bookNote}>
              {property.type === "rental"
                ? "Enquire about availability, viewing times and lease terms."
                : "Enquire about viewings, valuation and the sale process."}
            </p>
            <Button fullWidth size="lg" href={`/contact?topic=${encodeURIComponent(topic)}&property=${property.id}`}>
              Enquire
            </Button>
            <Button fullWidth variant="secondary" href={basePath} style={{ marginTop: 10 }}>
              ← All {property.type === "rental" ? "rentals" : "resale listings"}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
