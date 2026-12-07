// News Image entry — Monday, 7 December 2026.
// Copies the pre-rendered front page (entry.png, next to this file) into
// the make.fun output directory as /output/entry.png.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const outDir = '/output';
const dest = join(outDir, 'entry.png');

if (!existsSync(src)) {
  throw new Error(`entry.png not found at ${src}`);
}
// Runtime guard: refuse to ship anything that is not a real PNG file.
// A valid PNG always starts with the 8-byte magic signature 89 50 4E 47
// 0D 0A 1A 0A — if the render step produced a corrupt or truncated file,
// fail loudly here instead of submitting a broken image.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = readFileSync(src).subarray(0, 8);
if (!head.equals(PNG_MAGIC)) {
  throw new Error(`entry.png at ${src} is not a valid PNG (bad magic bytes)`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
console.log(`copied ${src} -> ${dest}`);
