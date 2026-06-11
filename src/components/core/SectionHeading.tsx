import clsx from "clsx";
import styles from "./SectionHeading.module.css";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "default" | "onDark";
  rule?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "default", rule = true, className }: SectionHeadingProps) {
  const center = align === "center";
  const dark = tone === "onDark";
  return (
    <div className={clsx(styles.root, center && styles.center, className)}>
      {eyebrow && (
        <div className={styles.eyebrowRow}>
          {rule && !center && <span className={clsx(styles.rule, dark && styles.ruleDark)} />}
          <span className={clsx(styles.eyebrow, dark && styles.eyebrowDark)}>{eyebrow}</span>
        </div>
      )}
      <h2 className={clsx(styles.title, dark && styles.titleDark)}>{title}</h2>
      {intro && <p className={clsx(styles.intro, dark && styles.introDark)}>{intro}</p>}
    </div>
  );
}
