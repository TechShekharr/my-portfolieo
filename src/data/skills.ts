export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

/**
 * Curated strictly around technologies learned or currently being explored.
 * No invented proficiency percentages or arbitrary ratings.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'PROGRAMMING',
    description: 'Core languages used for problem solving, fundamentals, and software construction.',
    items: [
      { name: 'C', context: 'Procedural & memory fundamentals' },
      { name: 'C++', context: 'Object-oriented & algorithmic coding' },
      { name: 'Python', context: 'Scripting, logic & AI exploration' },
      { name: 'JavaScript', context: 'Interactive web & application logic' },
    ],
  },
  {
    id: 'web-development',
    index: '02',
    title: 'WEB DEVELOPMENT',
    description: 'Building structured, responsive, and accessible interfaces for the modern web.',
    items: [
      { name: 'HTML', context: 'Semantic document architecture' },
      { name: 'CSS', context: 'Responsive layout & visual systems' },
      { name: 'JavaScript', context: 'DOM interaction & client-side behavior' },
    ],
  },
  {
    id: 'tools',
    index: '03',
    title: 'TOOLS & TECHNOLOGIES',
    description: 'Daily workflow tools for version control, collaboration, and code authoring.',
    items: [
      { name: 'Git', context: 'Source tracking & branching workflows' },
      { name: 'GitHub', context: 'Repositories, collaboration & pages' },
      { name: 'VS Code', context: 'Primary development environment' },
    ],
  },
  {
    id: 'interests',
    index: '04',
    title: 'AREAS OF INTEREST',
    description: 'Disciplines guiding ongoing coursework, curiosity, and future engineering focus.',
    items: [
      { name: 'Artificial Intelligence', context: 'Intelligent systems & reasoning' },
      { name: 'Machine Learning', context: 'Data-driven models & patterns' },
      { name: 'Software Development', context: 'Clean, maintainable engineering' },
      { name: 'Data Structures & Algorithms', context: 'Efficiency & problem solving' },
    ],
  },
];
