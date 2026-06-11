import clsx from "clsx";
import styles from "./SectionWrapper.module.css";

export interface SectionWrapperProps {
  tint?: string;
  tight?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SectionWrapper({ tint, tight, children, className, style }: SectionWrapperProps) {
  return (
    <section
      className={clsx(styles.section, tight && styles.tight, className)}
      style={{ background: tint, ...style }}
    >
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
