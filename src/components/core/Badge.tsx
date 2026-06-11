import clsx from "clsx";
import styles from "./Badge.module.css";

export interface BadgeProps {
  tone?: "neutral" | "brand" | "success" | "warning" | "danger";
  subtle?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ tone = "neutral", subtle = true, children, className }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[tone], !subtle && styles.solid, className)}>
      {children}
    </span>
  );
}
