import React from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  href?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  href,
  iconLeft,
  iconRight,
  children,
  className,
  ...rest
}: ButtonProps) {
  const cls = clsx(styles.btn, styles[variant], styles[size], fullWidth && styles.fullWidth, className);
  const content = (
    <>
      {iconLeft && <span style={{ display: "inline-flex" }}>{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span style={{ display: "inline-flex" }}>{iconRight}</span>}
    </>
  );
  if (href) {
    return <a href={href} className={cls}>{content}</a>;
  }
  return <button className={cls} {...rest}>{content}</button>;
}
