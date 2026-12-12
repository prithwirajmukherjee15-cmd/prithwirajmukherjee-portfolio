// Builds Last Bench from games/last-bench/src into site/play/pen-fight/.
// Usage: node games/last-bench/build.mjs [--dev]   (--dev skips minification)
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '../../site/play/pen-fight');
const assets = join(outDir, 'assets');
const dev = process.argv.includes('--dev');

rmSync(assets, { recursive: true, force: true });
mkdirSync(assets, { recursive: true });
// static files (character models, animation clips) are copied as they are
if (existsSync(join(here, 'public'))) cpSync(join(here, 'public'), outDir, { recursive: true });

const res = await build({
  entryPoints: [join(here, 'src/main.js')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
  legalComments: 'none',
  write: false,
  outdir: assets,
  entryNames: 'game',
  logLevel: 'warning',
});

const tags = [];
for (const f of res.outputFiles) {
  const ext = f.path.endsWith('.css') ? 'css' : 'js';
  const hash = createHash('sha256').update(f.contents).digest('hex').slice(0, 8);
  const name = `game-${hash}.${ext}`;
  writeFileSync(join(assets, name), f.contents);
  tags.push(ext === 'js'
    ? `  <script type="module" crossorigin src="/play/pen-fight/assets/${name}"></script>`
    : `  <link rel="stylesheet" crossorigin href="/play/pen-fight/assets/${name}">`);
}
const html = readFileSync(join(here, 'index.html'), 'utf8').replace('  <!-- BUILD:ASSETS -->', tags.join('\n'));
writeFileSync(join(outDir, 'index.html'), html);
console.log('Last Bench built:', readdirSync(assets).map(n => n).join(', '));
