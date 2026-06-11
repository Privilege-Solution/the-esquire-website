import clsx from "clsx";
import styles from "./Divider.module.css";

export interface DividerProps {
  ornament?: boolean;
  label?: string;
  tone?: "default" | "onDark";
  className?: string;
}

export function Divider({ ornament = false, label, tone = "default", className }: DividerProps) {
  if (!ornament && !label) {
    return <hr className={clsx(styles.line, styles[tone], className)} />;
  }
  return (
    <div className={clsx(styles.row, className)}>
      <span className={clsx(styles.line, styles[tone])} />
      {label ? (
        <span className={clsx(styles.label, styles[tone])}>{label}</span>
      ) : (
        <span className={clsx(styles.diamond, tone === "onDark" && styles.diamondDark)} />
      )}
      <span className={clsx(styles.line, styles[tone])} />
    </div>
  );
}
