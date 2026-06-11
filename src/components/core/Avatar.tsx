import Image from "next/image";
import styles from "./Avatar.module.css";

export interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: number;
  ring?: boolean;
}

export function Avatar({ src, alt = "", initials, size = 44, ring = false }: AvatarProps) {
  return (
    <span
      className={styles.avatar}
      style={{
        width: size, height: size,
        fontSize: Math.round(size * 0.4),
        boxShadow: ring ? "0 0 0 2px var(--white), 0 0 0 3px var(--teal-300)" : "none",
      }}
    >
      {src ? (
        <Image src={src} alt={alt} width={size} height={size} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
      ) : (
        <span>{initials}</span>
      )}
    </span>
  );
}
