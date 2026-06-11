"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/core/Button";
import { IconButton } from "@/components/core/IconButton";
import { useBooking } from "@/components/booking/BookingContext";
import { nav } from "@/lib/data";
import styles from "./Header.module.css";
import clsx from "clsx";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <img src="/logo/esquire-logo-teal.png" alt="The Esquire" className={styles.logoImg} />
        </Link>

        <nav className={styles.nav}>
          {nav.map((l) => (
            <Link key={l.en} href={l.href}
              className={clsx(styles.navLink, pathname.startsWith(l.href) && styles.navLinkActive)}>
              {l.en}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <span className={styles.desktopBook}>
            <Button size="sm" onClick={() => openBooking()}>Book a service</Button>
          </span>
          <span className={styles.mobileMenuBtn} style={{ display: "none" }}>
            <IconButton ariaLabel={open ? "Close menu" : "Open menu"} onClick={() => setOpen(v => !v)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </IconButton>
          </span>
        </div>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileLinks}>
            {nav.map((l) => (
              <Link key={l.en} href={l.href} className={styles.mobileLink} onClick={() => setOpen(false)}>
                {l.en}<span className={styles.mobileTh}>{l.th}</span>
              </Link>
            ))}
            <div className={styles.mobileBookBtn}>
              <Button fullWidth onClick={() => { openBooking(); setOpen(false); }}>Book a service</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
