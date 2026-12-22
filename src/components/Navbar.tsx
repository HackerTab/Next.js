import Link from 'next/link';
import styles from '@/styles/portfolio.module.css';

export function Navbar() {
  return (
    <nav className={styles.nav} aria-label="Primary">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}