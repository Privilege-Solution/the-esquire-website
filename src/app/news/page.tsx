import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { Card } from "@/components/core/Card";
import { Badge } from "@/components/core/Badge";
import { newsPosts } from "@/lib/data";
import styles from "./news.module.css";

export const metadata: Metadata = {
  title: "News & Activities",
  description: "News, guides and stories from The Esquire — Phuket property and home living.",
};

export default function NewsPage() {
  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading
          eyebrow="News & Activities · ข่าวสารและกิจกรรม"
          title="From the team"
          intro="News, guides and stories from the people looking after Phuket homes."
        />
      </SectionWrapper>
      <SectionWrapper>
        <div className={styles.grid}>
          {newsPosts.map(p => (
            <Link key={p.slug} href={`/news/${p.slug}`} style={{ textDecoration: "none" }}>
              <Card image={p.image} imageAlt={p.title} imageHeight={220} interactive>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <Badge tone="neutral">{p.category}</Badge>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--text-subtle)" }}>{p.date}</span>
                </div>
                <h3 style={{ margin: "0 0 10px", fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: 20, lineHeight: 1.2, color: "var(--text-strong)" }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--text-muted)" }}>{p.excerpt}</p>
              </Card>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
