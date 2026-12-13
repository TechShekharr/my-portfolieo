export interface JourneyMilestone {
  id: string;
  period: string;
  type: 'Education' | 'Certification' | 'Simulation' | 'Competition' | 'Milestone';
  title: string;
  organization: string;
  location?: string;
  description: string;
}

/**
 * Learning & Academic Timeline Registry.
 * Add internships, coursework, hackathons, and new projects here as they happen.
 */
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'lnct-btech-cse',
    period: 'Ongoing',
    type: 'Education',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'LNCT Group of Colleges',
    location: 'Bhopal, Madhya Pradesh, India',
    description:
      'Building a solid foundation in computer science fundamentals, programming in C, C++, Python, and JavaScript, data structures, algorithms, and software development.',
  },
  {
    id: 'forage-simulations-dec-2026',
    period: 'December 2026',
    type: 'Simulation',
    title: 'Industry Job Simulations — Goldman Sachs & Mastercard',
    organization: 'Forage Virtual Experience Programs',
    description:
      'Completed practical task simulations in Operations (Goldman Sachs) and Cybersecurity phishing simulation design & analysis (Mastercard).',
  },
  {
    id: 'nasscom-dataops-dec-2026',
    period: 'December 2026',
    type: 'Certification',
    title: 'Fueling Data Intelligence in Modern DataOps (Gold)',
    organization: 'FutureSkills Prime · NASSCOM IT-ITeS SSC & MeitY',
    description:
      'Cleared the NASSCOM competency assessment in modern DataOps and data intelligence with Gold Category distinction.',
  },
  {
    id: 'nspc-aug-2026',
    period: 'August 2026',
    type: 'Competition',
    title: 'National Student Paryavaran Competition (NSPC 2026)',
    organization: 'Ministry of Education · LNCT Group, Bhopal',
    description:
      'Participated in the national student competition, earning Silver category participation recognition.',
  },
];
