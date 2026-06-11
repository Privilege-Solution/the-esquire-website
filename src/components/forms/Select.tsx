"use client";
import styles from "./Select.module.css";

export interface SelectOption { value: string; label: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: (string | SelectOption)[];
  placeholder?: string;
}

export function Select({ label, hint, error, id, options, placeholder, required, ...rest }: SelectProps) {
  const fieldId = id || (label ? `sel-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const norm = options.map(o => typeof o === "string" ? { value: o, label: o } : o);
  return (
    <div className={styles.wrap}>
      {label && (
        <label htmlFor={fieldId} className={styles.label}>
          {label}{required && <span className={styles.required}>*</span>}
        </label>
      )}
      <div className={styles.selectWrap}>
        <select id={fieldId} required={required} className={styles.select} {...rest}>
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {norm.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span className={styles.chevron}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </span>
      </div>
      {error ? <span className={styles.errorMsg}>{error}</span>
        : hint ? <span className={styles.hint}>{hint}</span> : null}
    </div>
  );
}
