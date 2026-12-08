import fs from 'node:fs';
import path from 'node:path';
import { build } from 'vite';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'dist-portable');

await build({
  root,
  configFile: false,
  logLevel: 'silent',
  build: {
    outDir,
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: path.join(root, 'src/main.ts'),
      name: 'HellEscape',
      formats: ['iife'],
      fileName: () => 'bundle.js',
    },
    rolldownOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});

const htmlSrc = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const jsCode = fs.readFileSync(path.join(outDir, 'bundle.js'), 'utf8');
const cssFile = fs.readdirSync(outDir).find((f) => f.endsWith('.css'));
const cssCode = cssFile ? fs.readFileSync(path.join(outDir, cssFile), 'utf8') : '';

// Inline CSS & classic IIFE JS so double-clicking the HTML file works over file:// with zero server!
let portableHtml = htmlSrc
  .replace('<link rel="manifest" href="./manifest.json" />', '')
  .replace(
    '<link rel="icon" type="image/svg+xml" href="./icon.svg" />',
    '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 128 128%27%3E%3Crect width=%27128%27 height=%27128%27 rx=%2724%27 fill=%27%232a0819%27/%3E%3Cellipse cx=%2764%27 cy=%2728%27 rx=%2724%27 ry=%277%27 fill=%27none%27 stroke=%27%23ffe57f%27 stroke-width=%275%27/%3E%3Ccircle cx=%2764%27 cy=%2756%27 r=%2716%27 fill=%27%23ffe0bd%27/%3E%3C/svg%3E" />'
  )
  .replace('</head>', `  <style>\n${cssCode}\n  </style>\n  </head>`)
  .replace(
    '<script type="module" src="/src/main.ts"></script>',
    `<script>\n${jsCode.replaceAll('</script>', '<\\/script>')}\n</script>`
  );

const targetPath = path.join(root, 'HELL-ESCAPE-OFFLINE.html');
fs.writeFileSync(targetPath, portableHtml, 'utf8');
fs.rmSync(outDir, { recursive: true, force: true });
console.log(`Built self-contained double-clickable game: ${targetPath}`);
