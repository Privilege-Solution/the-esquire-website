import clsx from "clsx";
import styles from "./Tag.module.css";

export interface TagProps {
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export function Tag({ selected = false, onClick, children, className }: TagProps) {
  return (
    <button onClick={onClick} className={clsx(styles.tag, selected && styles.selected, className)}>
      {children}
    </button>
  );
}
