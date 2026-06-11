import type { Metadata } from "next";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { Card } from "@/components/core/Card";
import { Badge } from "@/components/core/Badge";
import styles from "./journal.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description: "Guides, tips and stories from The Esquire — Phuket property and home living.",
};

const posts = [
  { slug: "aircon-maintenance-phuket", category: "Technician", title: "Why aircon maintenance matters more in Phuket", excerpt: "High humidity accelerates coil fouling — here's what a twice-yearly clean actually prevents, and why the cost pays for itself in electricity alone.", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop", date: "May 2025" },
  { slug: "preparing-villa-rental", category: "Cleaning", title: "Getting your villa guest-ready: the 48-hour checklist", excerpt: "The six things guests notice in the first five minutes — and the two most owners forget before check-in.", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop", date: "April 2025" },
  { slug: "inviswise-safety", category: "Living", title: "Invisible protection for high-floor living", excerpt: "How 316-grade stainless cabling keeps children and pets safe on Phuket balconies — without interrupting the Andaman view.", image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800&auto=format&fit=crop", date: "March 2025" },
  { slug: "overseas-owner-guide", category: "Rental", title: "Managing a Phuket rental from abroad: what actually works", excerpt: "Three overseas owners share how they handle maintenance, bookings and turnover without ever being on the island.", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop", date: "February 2025" },
  { slug: "ozone-between-stays", category: "Cleaning", title: "Ozone treatment: the reset button between guest stays", excerpt: "What it does, when to use it, and why it's become standard in Phuket's short-term rental market.", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800&auto=format&fit=crop", date: "January 2025" },
  { slug: "resale-staging", category: "Resale", title: "Staging a Phuket condo for resale: less is more", excerpt: "Buyers imagine their life in a property, not yours. A stylist and a photographer walk through what actually moves units.", image: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=800&auto=format&fit=crop", date: "December 2024" },
];

export default function JournalPage() {
  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading eyebrow="Journal · บทความ" title="From the team" intro="Guides, tips and stories from the people looking after Phuket homes." />
      </SectionWrapper>
      <SectionWrapper>
        <div className={styles.grid}>
          {posts.map(p => (
            <a key={p.slug} href={`/journal/${p.slug}`} style={{ textDecoration: "none" }}>
              <Card image={p.image} imageAlt={p.title} imageHeight={220} interactive>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <Badge tone="neutral">{p.category}</Badge>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--text-subtle)" }}>{p.date}</span>
                </div>
                <h3 style={{ margin: "0 0 10px", fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: 20, lineHeight: 1.2, color: "var(--text-strong)" }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--text-muted)" }}>{p.excerpt}</p>
              </Card>
            </a>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
