export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  status: 'Template Slot' | 'In Progress' | 'Completed';
  summary: string;
  technologies: string[];
  /** Optional path inside /public/ (e.g. 'images/project-1.png'). Renders an architectural blueprint when omitted. */
  screenshot?: string;
  githubUrl?: string;
  liveUrl?: string;
  isPlaceholder?: boolean;
}

/**
 * Project Showcase Registry.
 * Replace these clearly marked placeholder slots with your completed projects as you build them.
 * Never claims unfinished or planned projects as completed work.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'slot-software-engineering',
    index: '01',
    title: 'Software Engineering Project — Ready to Add',
    status: 'Template Slot',
    summary:
      'Reserved slot for an upcoming systems, algorithmic, or C++ / Python software engineering project. Update src/data/projects.ts with your repository, screenshot, and technical summary once published.',
    technologies: ['C++', 'Python', 'Data Structures'],
    isPlaceholder: true,
  },
  {
    id: 'slot-ai-ml',
    index: '02',
    title: 'AI & Machine Learning Exploration — Ready to Add',
    status: 'Template Slot',
    summary:
      'Reserved slot for a Machine Learning or Artificial Intelligence experiment as part of ongoing technical study. Designed to showcase model objectives, dataset workflow, and evaluation notes.',
    technologies: ['Python', 'Machine Learning', 'Artificial Intelligence'],
    isPlaceholder: true,
  },
  {
    id: 'slot-web-application',
    index: '03',
    title: 'Web Development Project — Ready to Add',
    status: 'Template Slot',
    summary:
      'Reserved slot for a responsive web application built with modern HTML, CSS, and JavaScript. Includes direct links for source code on GitHub and a live deployment preview.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    isPlaceholder: true,
  },
];
