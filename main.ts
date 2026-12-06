// News-image entry for 5 December 2026 (Node 22, standard library only).
// The image beside this file is the whole entry: this program copies it
// to the output path the grader provides, so both runs write identical bytes.
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// The grader provides a writable /output, but creating it costs nothing
// and lets the program run locally without a pre-made directory.
mkdirSync(outDir, { recursive: true });

if (!existsSync(source)) {
  throw new Error('entry.png is missing from the repository');
}
copyFileSync(source, target);

const bytes = statSync(target).size;
const LIMIT = 1048576; // 1 MiB, the gate limit for this bounty
if (bytes > LIMIT) {
  console.error(`entry.png is ${bytes} bytes, over the 1 MiB gate limit`);
} else {
  console.error(`copied entry.png (${bytes} bytes) to ${target}`);
}
