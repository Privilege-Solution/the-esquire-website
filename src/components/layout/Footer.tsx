import Link from "next/link";
import { Divider } from "@/components/core/Divider";
import { nav, contact, hours } from "@/lib/data";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <img src="/logo/esquire-logo-white.png" alt="The Esquire" className={styles.logoImg} />
            <p className={styles.tagline}>
              Property management & household services for Phuket homes — cleaning, technicians and living assistance, kept to a single standard.
            </p>
          </div>

          <div className={styles.col}>
            <span className={styles.colHead}>Visit</span>
            {contact.address.map((a) => <span key={a} className={styles.colItem}>{a}</span>)}
            <a href={`mailto:${contact.email}`} className={styles.colLink}>{contact.email}</a>
            <a href={`tel:${contact.phone}`} className={styles.colLink}>{contact.phone}</a>
          </div>

          <div className={styles.col}>
            <span className={styles.colHead}>Hours</span>
            {hours.map((h) => (
              <div key={h.d} className={styles.colItemWrap}>
                <span className={styles.colItemStrong}>{h.d}</span>
                <span className={styles.colItem}>{h.h}</span>
              </div>
            ))}
          </div>

          <div className={styles.col}>
            <span className={styles.colHead}>Company</span>
            {nav.map((l) => (
              <Link key={l.en} href={l.href} className={styles.colLink}>{l.en}</Link>
            ))}
          </div>
        </div>

        <div className={styles.dividerWrap}><Divider tone="onDark" /></div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© {year} The Esquire. All rights reserved.</span>
          <div className={styles.socials}>
            {["Instagram", "Facebook", "LINE"].map((s) => (
              <span key={s} className={styles.social}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
