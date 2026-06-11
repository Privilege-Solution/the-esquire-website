import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/core/SectionHeading";
import { Avatar } from "@/components/core/Avatar";
import { Divider } from "@/components/core/Divider";
import { Button } from "@/components/core/Button";
import { services, testimonials, interiorImage } from "@/lib/data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "The Esquire - The Ease of Living",
  keywords: "The Esquire, The Ease of Living, Rental Service, Cleaning Service, Technician Service, Living Assistance Service",
  description: "The Esquire offers professional property management and a one stop service solution. With our expertise and highly qualified team, we are confident in our ability to enhance your quality of life to the highest standards.",
};

export default function HomePage() {
  const featured = services.filter(s => s.featured).slice(0, 3);
  return (
    <div>
      <Hero />

      {/* About split */}
      <SectionWrapper>
        <div className={styles.split}>
          <div>
            <SectionHeading
              eyebrow="About · เกี่ยวกับเรา"
              title="One house for the whole home"
              intro="The Esquire manages homes and rentals across Phuket — the cleaning, the repairs and the small things that keep a property cared for. Fewer suppliers, one standard, one number to call."
            />
            <div style={{ marginTop: 28 }}>
              <Button variant="secondary" href="/news">News & activities</Button>
            </div>
          </div>
          <div className={styles.splitImage}>
            <img src={interiorImage} alt="The Esquire interior" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </div>
      </SectionWrapper>

      {/* Featured services */}
      <SectionWrapper tint="var(--surface-tint)">
        <div className={styles.servicesHead}>
          <SectionHeading eyebrow="Services · บริการ" title="What we look after" intro="A full household team, on demand." />
          <Button variant="link" href="/services" iconRight={<span>→</span>}>View all services</Button>
        </div>
        <div className={styles.grid3}>
          {featured.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      </SectionWrapper>

      {/* How it works */}
      <SectionWrapper>
        <SectionHeading align="center" eyebrow="How it works · ขั้นตอน" title="Booked in three steps" />
        <div className={styles.steps}>
          {[
            { n: "01", t: "Request", d: "Choose a service and a time that suits you. No payment needed to request a visit." },
            { n: "02", t: "Confirm", d: "We confirm within the hour and assign a vetted, uniformed team to your home." },
            { n: "03", t: "Relax", d: "They arrive on time and leave it spotless. You approve the work — we follow up." },
          ].map(s => (
            <div key={s.n} className={styles.step}>
              <div className={styles.stepNum}>{s.n}</div>
              <h4 className={styles.stepTitle}>{s.t}</h4>
              <p className={styles.stepDesc}>{s.d}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper tint="var(--surface-inverse)" style={{ color: "#fff" }}>
        <SectionHeading align="center" tone="onDark" eyebrow="In their words · รีวิว" title="Trusted by owners" />
        <div className={styles.testimonials}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.testimonial}>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.testimonialAuthor}>
                <Avatar src={t.avatar} alt={t.name} size={44} />
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA band */}
      <SectionWrapper tint="var(--surface-tint-2)">
        <div className={styles.cta}>
          <Divider ornament />
          <h2 style={{ margin: "28px 0 16px", fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "var(--text-h1)", color: "var(--text-strong)" }}>Book a service today</h2>
          <p style={{ margin: "0 0 28px", fontSize: "var(--text-lead)", fontWeight: 300, color: "var(--text-muted)" }}>Two taps to request a visit. We'll confirm within the hour.</p>
          <BookButton />
        </div>
      </SectionWrapper>
    </div>
  );
}

// Thin client wrapper just for the booking button
import { BookButton } from "./_BookButton";
