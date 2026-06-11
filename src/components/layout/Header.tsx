"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/core/Button";
import { IconButton } from "@/components/core/IconButton";
import { useBooking } from "@/components/booking/BookingContext";
import { nav } from "@/lib/data";
import styles from "./Header.module.css";
import clsx from "clsx";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setDesktopDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!desktopDropdownOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [desktopDropdownOpen]);

  const isActive = (href: string) => {
    if (href === "/services") return pathname.startsWith("/services");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <img src="/logo/esquire-logo-teal.png" alt="The Esquire" className={styles.logoImg} />
        </Link>

        <nav className={styles.nav}>
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.en}
                ref={dropdownRef}
                className={clsx(styles.dropdown, desktopDropdownOpen && styles.dropdownOpen)}
              >
                <button
                  type="button"
                  className={clsx(
                    styles.navLink,
                    styles.dropdownTrigger,
                    isActive(item.href) && styles.navLinkActive
                  )}
                  onClick={() => setDesktopDropdownOpen(v => !v)}
                  aria-expanded={desktopDropdownOpen}
                  aria-haspopup="true"
                >
                  {item.en}
                  <ChevronDown size={14} className={styles.chevron} aria-hidden />
                </button>
                <div className={styles.dropdownMenu}>
                  <Link
                    href={item.href}
                    className={clsx(styles.dropdownLink, pathname === item.href && styles.dropdownLinkActive)}
                    onClick={() => setDesktopDropdownOpen(false)}
                  >
                    All services
                  </Link>
                  {item.children.map((child) => (
                    <Link
                      key={child.en}
                      href={child.href}
                      className={clsx(styles.dropdownLink, pathname === child.href && styles.dropdownLinkActive)}
                      onClick={() => setDesktopDropdownOpen(false)}
                    >
                      {child.en}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.en}
                href={item.href}
                className={clsx(styles.navLink, isActive(item.href) && styles.navLinkActive)}
              >
                {item.en}
              </Link>
            )
          )}
        </nav>

        <div className={styles.actions}>
          <span className={styles.desktopBook}>
            <Button size="sm" onClick={() => openBooking()}>Book a service</Button>
          </span>
          <span className={styles.mobileMenuBtn}>
            <IconButton ariaLabel={open ? "Close menu" : "Open menu"} onClick={() => setOpen(v => !v)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </IconButton>
          </span>
        </div>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileLinks}>
            {nav.map((item) =>
              item.children ? (
                <div key={item.en} className={styles.mobileGroup}>
                  <button
                    type="button"
                    className={clsx(styles.mobileLink, styles.mobileToggle, isActive(item.href) && styles.mobileLinkActive)}
                    onClick={() => setServicesOpen(v => !v)}
                    aria-expanded={servicesOpen}
                  >
                    {item.en}
                    <span className={styles.mobileTh}>{item.th}</span>
                    <ChevronDown size={16} className={clsx(styles.mobileChevron, servicesOpen && styles.mobileChevronOpen)} />
                  </button>
                  {servicesOpen && (
                    <div className={styles.mobileSubLinks}>
                      {item.children.map((child) => (
                        <Link
                          key={child.en}
                          href={child.href}
                          className={styles.mobileSubLink}
                          onClick={() => setOpen(false)}
                        >
                          {child.en}
                          <span className={styles.mobileTh}>{child.th}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.en}
                  href={item.href}
                  className={clsx(styles.mobileLink, isActive(item.href) && styles.mobileLinkActive)}
                  onClick={() => setOpen(false)}
                >
                  {item.en}
                  <span className={styles.mobileTh}>{item.th}</span>
                </Link>
              )
            )}
            <div className={styles.mobileBookBtn}>
              <Button fullWidth onClick={() => { openBooking(); setOpen(false); }}>Book a service</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
