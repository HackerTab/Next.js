import { useState, type FormEvent } from 'react';
import { Navbar } from '@/components/Navbar';
import styles from '@/styles/portfolio.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className={styles.container}>
      <Navbar />
      <section className={styles.section}>
        <h1>Contact</h1>
        {submitted ? (
          <p>Thanks for reaching out. Wire this form to an API route or form service for production.</p>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <label className={styles.field}>
              Email
              <input type="email" required className={styles.input} />
            </label>
            <label className={styles.field}>
              Message
              <textarea required rows={4} className={styles.textarea} />
            </label>
            <button type="submit" className={styles.submitBtn}>
              Send
            </button>
          </form>
        )}
      </section>
    </main>
  );
}