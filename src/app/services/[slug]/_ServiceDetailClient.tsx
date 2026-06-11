"use client";
import { useBooking } from "@/components/booking/BookingContext";
import { Button } from "@/components/core/Button";
import { Badge } from "@/components/core/Badge";
import { Divider } from "@/components/core/Divider";
import type { Service } from "@/lib/data";
import styles from "./service-detail.module.css";

export function ServiceDetailClient({ service }: { service: Service }) {
  const { openBooking } = useBooking();
  return (
    <div>
      {/* Hero image */}
      <div className={styles.hero}>
        <img src={service.image} alt={service.name} className={styles.heroImg} />
        <div className={styles.heroScrim} />
        <div className={styles.heroContent}>
          <span className="eyebrow" style={{ color: "var(--teal-100)" }}>{service.category}</span>
          <h1 className={styles.heroTitle}>{service.name}</h1>
          <p className={styles.heroTagline}>{service.tagline}</p>
        </div>
      </div>

      {/* Body + Sticky aside */}
      <div className={styles.layout}>
        <article className={styles.article}>
          <div className={styles.meta}>
            <Badge tone="neutral">{service.duration}</Badge>
            {service.tag && <Badge tone="brand" subtle={false}>{service.tag}</Badge>}
          </div>
          <p className={styles.blurb}>{service.blurb}</p>
          <Divider />
          <h3 className={styles.includesTitle}>What's included</h3>
          <ul className={styles.includes}>
            {service.includes.map(item => (
              <li key={item} className={styles.includesItem}>
                <span className={styles.checkmark}>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </article>

        {/* Sticky booking card */}
        <aside className={styles.aside}>
          <div className={styles.bookCard}>
            <div className={styles.bookPrice}>{service.price}</div>
            <div className={styles.bookDuration}>{service.duration}</div>
            <Divider />
            <p className={styles.bookNote}>No payment needed to request a visit. We confirm within the hour.</p>
            <Button fullWidth size="lg" onClick={() => openBooking(service.id)}>Reserve this service</Button>
            <Button fullWidth variant="secondary" href="/services" style={{ marginTop: 10 }}>← All services</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
