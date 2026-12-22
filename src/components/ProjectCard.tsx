import Image from 'next/image';
import type { Project } from '@/data/portfolio';
import styles from '@/styles/portfolio.module.css';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        width={600}
        height={340}
        className={styles.cardImage}
      />
      <h2>{project.title}</h2>
      <p>{project.summary}</p>
      <p className={styles.stack}>{project.stack.join(' · ')}</p>
      <a href={project.repoUrl} target="_blank" rel="noreferrer">
        Repository
      </a>
    </article>
  );
}