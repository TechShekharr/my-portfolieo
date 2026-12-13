export type CertificateFileType = 'pdf' | 'image';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  category: 'Certification' | 'Job Simulation' | 'Competition' | 'Course';
  /** Exact file name placed inside /public/certificates/ (supports .jpg, .jpeg, .png, .webp, .pdf) */
  fileName: string;
  summary?: string;
  credentialId?: string;
}

const IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

export function getCertificateFileType(fileName: string): CertificateFileType {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
  if (IMAGE_EXTENSIONS.has(ext)) {
    return 'image';
  }
  return 'pdf';
}

export function getCertificateAssetUrl(fileName: string): string {
  const encodedName = encodeURIComponent(fileName);
  return `${import.meta.env.BASE_URL}certificates/${encodedName}`;
}

/**
 * Central Certificate Registry.
 * Add a file to /public/certificates/ and append an entry here to display it automatically.
 * Supported formats: .jpg, .jpeg, .png, .webp, .pdf
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nasscom-dataops-2026',
    title: 'Fueling Data Intelligence in Modern DataOps',
    issuer: 'FutureSkills Prime · NASSCOM IT-ITeS SSC & MeitY',
    issueDate: 'December 3, 2026',
    category: 'Certification',
    fileName: 'nasscom certificate.pdf',
    summary:
      'Gold Category assessment certification aligned to Competency Standards developed by IT-ITeS Sector Skills Council NASSCOM.',
    credentialId: 'FSP/2026/12/10552901',
  },
  {
    id: 'goldman-sachs-operations-2026',
    title: 'Operations Job Simulation',
    issuer: 'Goldman Sachs · Forage',
    issueDate: 'December 13, 2026',
    category: 'Job Simulation',
    fileName: 'Goldman Sachs.pdf',
    summary:
      'Completed practical simulation tasks covering foundations of operations and facilitating ultra-high net worth transactions.',
  },
  {
    id: 'mastercard-cybersecurity-2026',
    title: 'Cybersecurity Job Simulation',
    issuer: 'Mastercard · Forage',
    issueDate: 'December 13, 2026',
    category: 'Job Simulation',
    fileName: 'Mastercard.pdf',
    summary:
      'Completed practical simulation tasks in designing a phishing email simulation and interpreting simulation results.',
  },
  {
    id: 'nspc-2026',
    title: 'NSPC 2026 — National Student Paryavaran Competition',
    issuer: 'Ministry of Education & LNCT Group, Bhopal',
    issueDate: 'August 28, 2026',
    category: 'Competition',
    fileName: 'SUNNY CRTIFITE.jpeg',
    summary:
      'Certificate of Participation (Silver Category) in the National Student Paryavaran Competition 2026.',
    credentialId: 'NSPC-2026-d2e363a7',
  },
];
