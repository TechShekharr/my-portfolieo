import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Automatically adapts base path for GitHub Pages when GITHUB_REPOSITORY is set in CI,
// or falls back to './' so relative assets work both locally and on project subpaths.
const nodeEnv =
  (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env ?? {};
const repoName = nodeEnv.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = Boolean(repoName && repoName.endsWith('.github.io'));
const base = nodeEnv.VITE_BASE_PATH ?? (repoName ? (isUserSite ? '/' : `/${repoName}/`) : './');

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          gsap: ['gsap'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
