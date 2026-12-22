export interface Project {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  image: string;
  repoUrl: string;
}

export const SKILLS: string[] = [
  'TypeScript',
  'React',
  'Next.js',
  'CSS Modules',
  'Node.js',
  'PostgreSQL',
];

export const PROJECTS: Project[] = [
  {
    id: 'analytics-ui',
    title: 'Telemetry Dashboard',
    summary: 'Real-time metrics viewer with role-based filters and keyboard navigation.',
    stack: ['Next.js', 'TypeScript', 'CSS Modules'],
    image: '/project-dash.png',
    repoUrl: 'https://github.com/example/telemetry-dashboard',
  },
];