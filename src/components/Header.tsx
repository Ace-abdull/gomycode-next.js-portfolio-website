import Link from "next/link";
import styles from "@/styles/Header.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.logo} href="/">
        AM
      </Link>
      <nav className={styles.nav} aria-label="Main navigation">
        {navItems.map((item) => (
          <Link className={styles.navLink} href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
