"use client";
import styles from "./Textarea.module.css";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Textarea({ label, hint, error, id, required, rows = 4, ...rest }: TextareaProps) {
  const fieldId = id || (label ? `ta-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <div className={styles.wrap}>
      {label && (
        <label htmlFor={fieldId} className={styles.label}>
          {label}{required && <span className={styles.required}>*</span>}
        </label>
      )}
      <textarea id={fieldId} required={required} rows={rows} className={styles.textarea} {...rest} />
      {error ? <span className={styles.errorMsg}>{error}</span>
        : hint ? <span className={styles.hint}>{hint}</span> : null}
    </div>
  );
}
