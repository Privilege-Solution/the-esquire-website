import Image from "next/image";
import clsx from "clsx";
import styles from "./Card.module.css";

export interface CardProps {
  image?: string;
  imageAlt?: string;
  imageHeight?: number;
  interactive?: boolean;
  padding?: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ image, imageAlt = "", imageHeight = 200, interactive = false, padding, children, className, onClick }: CardProps) {
  return (
    <div className={clsx(styles.card, interactive && styles.interactive, className)} onClick={onClick}>
      {image && (
        <div className={styles.imageWrap} style={{ height: imageHeight }}>
          <img src={image} alt={imageAlt} className={styles.image} style={{ height: imageHeight }} />
        </div>
      )}
      <div className={styles.body} style={padding ? { padding } : undefined}>{children}</div>
    </div>
  );
}
