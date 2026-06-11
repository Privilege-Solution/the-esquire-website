"use client";
import { useState } from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Input({ label, hint, error, id, required, className, ...rest }: InputProps) {
  const [focus, setFocus] = useState(false);
  const fieldId = id || (label ? `fld-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <div className={clsx(styles.wrap, error && styles.error, className)}>
      {label && (
        <label htmlFor={fieldId} className={styles.label}>
          {label}{required && <span className={styles.required}>*</span>}
        </label>
      )}
      <input
        id={fieldId} required={required}
        className={styles.input}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        {...rest}
      />
      {error ? <span className={styles.errorMsg}>{error}</span>
        : hint ? <span className={styles.hint}>{hint}</span> : null}
    </div>
  );
}
