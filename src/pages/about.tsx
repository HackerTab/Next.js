import { Navbar } from '@/components/Navbar';
import { SKILLS } from '@/data/portfolio';
import styles from '@/styles/portfolio.module.css';

export default function AboutPage() {
  return (
    <main className={styles.container}>
      <Navbar />
      <section className={styles.section}>
        <h1>About &amp; Skills</h1>
        <p>Focus areas: UI architecture, TypeScript ergonomics, and web performance.</p>
        <ul>
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}