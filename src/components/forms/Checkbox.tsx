"use client";
import clsx from "clsx";
import styles from "./Checkbox.module.css";

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  error?: string;
  onChange?: (checked: boolean) => void;
  id?: string;
}

export function Checkbox({ label, checked = false, error, onChange, id }: CheckboxProps) {
  return (
    <div>
      <label className={clsx(styles.wrap, checked && styles.checked)} htmlFor={id}>
        <input type="checkbox" id={id} className={styles.input} checked={checked}
          onChange={e => onChange?.(e.target.checked)} />
        <span className={styles.box}>
          {checked && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.8 7L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
      {error && <span className={styles.errorMsg}>{error}</span>}
    </div>
  );
}
