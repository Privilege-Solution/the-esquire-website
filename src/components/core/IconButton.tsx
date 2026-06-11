import clsx from "clsx";
import styles from "./IconButton.module.css";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  round?: boolean;
  ariaLabel: string;
  href?: string;
  children: React.ReactNode;
}

export function IconButton({ variant = "ghost", size = "md", round = false, ariaLabel, href, children, className, ...rest }: IconButtonProps) {
  const cls = clsx(styles.btn, styles[variant], styles[size], round && styles.round, className);
  if (href) return <a href={href} aria-label={ariaLabel} className={cls}>{children}</a>;
  return <button aria-label={ariaLabel} className={cls} {...rest}>{children}</button>;
}
