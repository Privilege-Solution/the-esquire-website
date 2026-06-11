import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { contact, hours } from "@/lib/data";
import { ContactForm } from "./_ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with The Esquire — Phuket property management and household services.",
};

export default function ContactPage() {
  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading eyebrow="Contact · ติดต่อ" title="Get in touch" intro="Book a service, ask a question, or just say hello — we'll reply within the hour." />
      </SectionWrapper>

      <SectionWrapper>
        <div className={styles.layout}>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>

          <div className={styles.info}>
            <div className={styles.infoBlock}>
              <h4 className={styles.infoHead}>Visit us</h4>
              {contact.address.map(a => <p key={a} className={styles.infoLine}>{a}</p>)}
            </div>
            <div className={styles.infoBlock}>
              <h4 className={styles.infoHead}>Contact</h4>
              <a href={`mailto:${contact.email}`} className={styles.infoLink}>{contact.email}</a>
              <a href={`tel:${contact.phone}`} className={styles.infoLink}>{contact.phone}</a>
              <p className={styles.infoLine}>LINE: {contact.line}</p>
            </div>
            <div className={styles.infoBlock}>
              <h4 className={styles.infoHead}>Opening hours</h4>
              {hours.map(h => (
                <div key={h.d} className={styles.hourRow}>
                  <span className={styles.infoLine}>{h.d}</span>
                  <span className={styles.hourTime}>{h.h}</span>
                </div>
              ))}
            </div>
            <div className={styles.mapPlaceholder}>
              <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-sans)" }}>📍 Map — replace with Google Maps embed</span>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
