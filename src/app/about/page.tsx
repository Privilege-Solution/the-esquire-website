import type { Metadata } from "next";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { Divider } from "@/components/core/Divider";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "The Esquire story — managing Phuket homes to a single, trusted standard.",
};

const stats = [
  { n: "5", l: "Development phases" },
  { n: "100+", l: "Units managed" },
  { n: "1 hr", l: "Confirmation time" },
  { n: "5", l: "Service categories" },
];

export default function AboutPage() {
  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)">
        <SectionHeading
          eyebrow="About · เกี่ยวกับเรา"
          title="One house for the whole home"
          intro="We started The Esquire because managing a Phuket property shouldn't mean juggling six different suppliers. Everything your home needs — one team, one standard, one number to call."
        />
      </SectionWrapper>

      <SectionWrapper>
        <div className={styles.statsRow}>
          {stats.map(s => (
            <div key={s.l} className={styles.stat}>
              <div className={styles.statNum}>{s.n}</div>
              <div className={styles.statLabel}>{s.l}</div>
            </div>
          ))}
        </div>

        <Divider ornament style={{ margin: "var(--space-8) 0" }} />

        <div className={styles.story}>
          <div>
            <h2 className={styles.storyHead}>The Esquire story</h2>
            <p>Founded in Phuket, The Esquire grew from a single-building cleaning service into a full property-management team across five residential phases. Every service — cleaning, technicians, living assistance, rental, and resale — is delivered by the same vetted team, to the same standard.</p>
            <p>We work for overseas owners managing from afar, local owners with multiple units, and tenants who simply want a home that runs without effort. Our confirmation-within-the-hour promise is the one thing every client asks for first. So we built it in from the start.</p>
          </div>
          <div>
            <h2 className={styles.storyHead}>Our approach</h2>
            <p>Luxury doesn't mean expensive — it means reliable. A clean that's the same every week. A technician who shows up when they say. An aircon that's been maintained, not just crossed off a list.</p>
            <p>We'd rather do fewer things properly than many things inconsistently. That's why every service we offer is one our team genuinely excels at — and why we'll tell you honestly when something is outside our scope.</p>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
