import type { Metadata } from "next";
import { SectionWrapper } from "@/components/sections/SectionWrapper";
import { SectionHeading } from "@/components/core/SectionHeading";
import { phases, projectsImage } from "@/lib/data";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Five phases of managed residences across Phuket, from studios to hillside villas.",
};

export default function ProjectsPage() {
  return (
    <div>
      {/* Page hero */}
      <div className={styles.hero}>
        <img src={projectsImage} alt="The Esquire development phases" className={styles.heroBg} />
        <div className={styles.heroScrim} />
        <div className={styles.heroContent}>
          <SectionHeading
            eyebrow="Projects · โครงการ"
            title="Five phases, one standard"
            intro="From studios to hillside villas — each phase of The Esquire development is managed to the same service standard."
            tone="onDark"
          />
        </div>
      </div>

      {/* Phases */}
      <SectionWrapper>
        <div className={styles.phases}>
          {phases.map((p, i) => (
            <div key={p.n} className={styles.phase}>
              <div className={styles.phaseNum}>{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3 className={styles.phaseName}>{p.n} — {p.t}</h3>
                <p className={styles.phaseNote}>{p.note}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
