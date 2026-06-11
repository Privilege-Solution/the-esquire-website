import type { Metadata } from "next";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { Button } from "@/components/core/Button";
import { Badge } from "@/components/core/Badge";
import { Divider } from "@/components/core/Divider";
import { invisewisePrograms, invisewiseComparison } from "@/lib/data";
import styles from "./invisewise.module.css";

export const metadata: Metadata = {
  title: "Invisewise",
  description: "Transparent profit-sharing rental management programs for Phuket property owners — 70/30 and 80/20 tiers.",
};

export default function InvisewisePage() {
  return (
    <div>
      <SectionWrapper tint="var(--surface-tint)" tight>
        <SectionHeading
          eyebrow="Invisewise · อินวิสไวส์"
          title="Passive rental income, transparent profit sharing"
          intro="Two management programs built around a simple principle — you keep the majority of net rental profit, and The Esquire handles the rest. Choose the level of involvement that suits you."
        />
      </SectionWrapper>

      <SectionWrapper>
        <div className={styles.ratioSection}>
          <h3 className={styles.programName} style={{ marginBottom: "var(--space-6)" }}>How profit is shared</h3>
          {invisewisePrograms.map(program => (
            <div key={program.id} className={styles.ratioBlock}>
              <div className={styles.ratioHeader}>
                <span className={styles.ratioLabel}>{program.name}</span>
                <span className={styles.ratioValue}>{program.ratio}</span>
              </div>
              <div className={styles.ratioBar}>
                <div className={styles.ratioOwner} style={{ width: `${program.ownerShare}%` }} />
                <div className={styles.ratioEsquire} />
              </div>
              <div className={styles.ratioLegend}>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.legendOwner}`} />
                  Owner — {program.ownerShare}%
                </span>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.legendEsquire}`} />
                  Esquire fee — {program.esquireShare}%
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.programGrid}>
          {invisewisePrograms.map(program => (
            <div
              key={program.id}
              className={`${styles.programCard} ${program.highlight ? styles.programCardHighlight : ""}`}
            >
              {program.highlight && <Badge tone="brand" subtle={false}>Recommended</Badge>}
              <div className={styles.programRatio}>{program.ratio}</div>
              <div>
                <h3 className={styles.programName}>{program.name}</h3>
                <span className={styles.programNameTh}>{program.nameTh}</span>
              </div>
              <p className={styles.programTagline}>{program.tagline}</p>
              <p className={styles.programBlurb}>{program.blurb}</p>
              <ul className={styles.programIncludes}>
                {program.includes.map(item => (
                  <li key={item}>
                    <span className={styles.check}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                href={`/contact?topic=${encodeURIComponent("Invisewise")}&program=${program.id}`}
                fullWidth
              >
                Discuss this program
              </Button>
            </div>
          ))}
        </div>

        <h3 className={styles.programName} style={{ marginBottom: "var(--space-5)" }}>Program comparison</h3>
        <div className={styles.compareWrap}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th>Feature</th>
                <th>70 / 30</th>
                <th>80 / 20</th>
              </tr>
            </thead>
            <tbody>
              {invisewiseComparison.map(row => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>{row.seventyThirty}</td>
                  <td>{row.eightyTwenty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className={styles.programName} style={{ marginBottom: "var(--space-5)" }}>Who each program is for</h3>
        <div className={styles.fitGrid}>
          {invisewisePrograms.map(program => (
            <div key={program.id} className={styles.fitCard}>
              <div className={styles.fitRatio}>{program.ratio}</div>
              <p className={styles.fitText}>{program.idealFor}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper tint="var(--surface-tint-2)">
        <div className={styles.cta}>
          <Divider ornament />
          <h2 style={{ margin: "28px 0 16px", fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "var(--text-h2)", color: "var(--text-strong)" }}>
            Ready to discuss your property?
          </h2>
          <p style={{ margin: "0 0 28px", fontSize: "var(--text-lead)", fontWeight: 300, color: "var(--text-muted)" }}>
            Tell us about your unit and we'll recommend the right Invisewise program.
          </p>
          <Button size="lg" href="/contact?topic=Invisewise">Get in touch</Button>
        </div>
      </SectionWrapper>
    </div>
  );
}
