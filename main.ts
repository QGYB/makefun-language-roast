import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'PowerShell spells greater-than as -gt, because `>` was busy overwriting a file called 5.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
