# Sunny Shekhar — Developer Portfolio

Personal portfolio website for **Sunny Shekhar**, B.Tech Computer Science and Engineering student at **LNCT Group of Colleges, Bhopal**. Built with React, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, and an interactive Three.js / WebGL spatial experience.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages automated CI/CD workflow
├── public/
│   ├── certificates/              # Certificate files (.pdf, .jpg, .jpeg, .png, .webp)
│   ├── images/                    # Place profile.jpg & project screenshots here
│   ├── 404.html                   # SPA fallback for GitHub Pages
│   └── resume.pdf                 # Optional resume PDF
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certificates.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Journey.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Scene3D.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   ├── certificates.ts        # Central certificate registry
│   │   ├── journey.ts             # Education & learning timeline
│   │   ├── projects.ts            # Project showcase slots
│   │   ├── skills.ts              # Categorized technical skills
│   │   └── social.ts              # Personal details, GitHub, LinkedIn, Email
│   ├── styles/
│   │   └── global.css             # Editorial typography, dark/light tokens, grid rules
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## 1. Install Dependencies

Ensure **Node.js (v20+)** and **npm** are installed, then run:

```bash
npm install
```

*(Note: In Windows PowerShell if script execution is restricted, run `npm.cmd install`.)*

---

## 2. Run Locally

Start the Vite development server with hot reload:

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

To verify TypeScript types and the production bundle locally:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## 3. Add Your Photograph

1. Save your real portrait photograph as `profile.jpg`.
2. Place it at:
   ```text
   public/images/profile.jpg
   ```
3. The Hero portrait frame automatically loads `public/images/profile.jpg` with natural aspect framing (`4:5`) and zero artificial alteration.
   - If you use a different filename (for example `profile.png`), update `profileImage` in `src/data/social.ts`.

---

## 4. Add Certificates

Static sites hosted on GitHub Pages cannot scan local directories at runtime, so certificates are driven from a single registry file:

1. Drop your certificate image or PDF (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.pdf`) into:
   ```text
   public/certificates/
   ```
2. Open `src/data/certificates.ts` and add a new entry to the `CERTIFICATES` array:
   ```ts
   {
     id: 'unique-certificate-id',
     title: 'Certificate Title',
     issuer: 'Issuing Organization',
     issueDate: 'Month Day, Year', // Optional
     category: 'Certification',     // 'Certification' | 'Job Simulation' | 'Competition' | 'Course'
     fileName: 'your-certificate.pdf',
     summary: 'Brief factual description of what was completed.',
     credentialId: 'OPTIONAL-ID',
   }
   ```
3. The Certificates section will automatically render its preview, modal viewer, category filter, and new-tab link.

---

## 5. Add Projects

1. Place optional project screenshots in `public/images/` (e.g., `public/images/project-1.png`).
2. Open `src/data/projects.ts` and replace or append entries in `PROJECTS`:
   ```ts
   {
     id: 'my-project-id',
     index: '01',
     title: 'Project Name',
     status: 'Completed',
     summary: 'Clear explanation of what the project does and why you built it.',
     technologies: ['Python', 'JavaScript'],
     screenshot: 'images/project-1.png',
     githubUrl: 'https://github.com/your-username/your-repo',
     liveUrl: 'https://your-demo-url.com', // Optional
   }
   ```

---

## 6. Update Social Links & Contact Info

Open `src/data/social.ts` and update `SOCIAL_CONFIG`:

```ts
export const SOCIAL_CONFIG = {
  githubUsername: 'your-github-username',
  githubUrl: 'https://github.com/your-github-username',
  linkedinUrl: 'https://www.linkedin.com/in/your-linkedin-profile',
  email: 'your.email@example.com',
} as const;
```

- Setting `githubUsername` automatically enables a live public GitHub profile summary in the Contact section (fetched from the GitHub REST API — no fake stats are ever displayed).

---

## 7. Add Your Resume

1. Export your resume as a PDF named `resume.pdf`.
2. Place it at:
   ```text
   public/resume.pdf
   ```
3. The **Download Resume** button in the Hero section will download/open it directly.

---

## 8. Deploy Using GitHub Pages

This repository includes `.github/workflows/deploy.yml` and automatic base-path detection in `vite.config.ts`.

1. Push your repository to GitHub (default branch `main`).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `npm ci`, `npm run build`, and deploys `./dist` to GitHub Pages.

### Base Path Behavior
- For a user/organization site (`<username>.github.io`), `vite.config.ts` uses `/`.
- For a project repository (`<username>.github.io/<repo-name>/`), `vite.config.ts` automatically uses `/<repo-name>/` from `GITHUB_REPOSITORY` during GitHub Actions builds.
