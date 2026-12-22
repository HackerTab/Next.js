import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import styles from '@/styles/portfolio.module.css';

export default function HomePage() {
  return (
    <main className={styles.container}>
      <Navbar />
      <section className={styles.hero}>
        <Image
          src="/avatar.png"
          alt="Profile portrait"
          width={112}
          height={112}
          priority
          className={styles.avatar}
        />
        <div>
          <h1>Alex Rivera — Frontend Engineer</h1>
          <p>Building accessible, typed web applications with React and Next.js.</p>
          <Link href="/projects" className={styles.cta}>
            View Projects
          </Link>
        </div>
      </section>
    </main>
  );
}