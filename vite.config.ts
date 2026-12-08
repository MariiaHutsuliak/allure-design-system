import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';

// Вкладка «Код» у Playground показує реальні вихідні файли компонента.
const FILES = [
  'src/components/CpwCalculatorCard/CpwCalculatorCard.tsx',
  'src/components/CpwCalculatorCard/CpwCalculatorCard.css',
  'src/components/CpwCalculatorCard/CpwWithHelp.tsx',
  'src/styles/tokens.css',
];
const sources = Object.fromEntries(
  FILES.map((f) => [f.split('/').pop() as string, fs.readFileSync(f, 'utf8')]),
);

export default defineConfig({
  plugins: [react()],
  define: { __SOURCES__: JSON.stringify(sources) },
});
