"use client";
import { useBooking } from "@/components/booking/BookingContext";
import { Button } from "@/components/core/Button";
import { heroImage } from "@/lib/data";
import styles from "./Hero.module.css";

export function Hero() {
  const { openBooking } = useBooking();
  return (
    <section className={styles.hero}>
      <img src={heroImage} alt="The Esquire" className={styles.bg} />
      <div className={styles.scrim} />
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span className={styles.eyebrowText}>Phuket, Thailand · Est. MMXXIV</span>
        </div>
        <h1 className={styles.title}>
          Your home, <em className={styles.titleEm}>quietly</em> looked after.
        </h1>
        <p className={styles.lead}>
          Cleaning, technicians and living assistance for Phuket homes and rentals — booked in two taps, confirmed within the hour.
        </p>
        <div className={styles.ctas}>
          <Button size="lg" onClick={() => openBooking()}>Book a service</Button>
          <Button size="lg" variant="secondary" href="/services"
            style={{ color: "#fff", borderColor: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.06)" }}>
            View services
          </Button>
        </div>
      </div>
    </section>
  );
}
