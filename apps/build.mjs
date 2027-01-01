import { build } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('.', import.meta.url));
const projects = [
  'design-sense', 'design-sense-2', 'design-sense-3', 'design-tool',
  'font-test', 'designer-survival', 'pixel-detector', 'cipher',
];

for (const project of projects) {
  const root = path.join(directory, project);
  console.log('Building ' + project);
  await build({
    configFile: false,
    root,
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: { alias: { '@': root } },
    build: {
      outDir: path.resolve(directory, '..', 'dist', project),
      emptyOutDir: true,
    },
  });
}
