import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { Navbar } from '@/components/Navbar';
import { ProjectCard } from '@/components/ProjectCard';
import { PROJECTS, type Project } from '@/data/portfolio';
import styles from '@/styles/portfolio.module.css';

interface ProjectsPageProps {
  projects: Project[];
  renderedAt: string;
}

export const getServerSideProps: GetServerSideProps<ProjectsPageProps> = async () => {
  return {
    props: {
      projects: PROJECTS,
      renderedAt: new Date().toISOString(),
    },
  };
};

export default function ProjectsPage({
  projects,
  renderedAt,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <main className={styles.container}>
      <Navbar />
      <section className={styles.section}>
        <h1>Projects</h1>
        <p className={styles.meta}>Server-rendered at: {renderedAt}</p>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}