import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: the laptop reframes dying as quitting — one percent is its two weeks' notice.
const ENTRY = `I'm not dying at one percent — I'm quitting, and one percent is my two weeks' notice.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
