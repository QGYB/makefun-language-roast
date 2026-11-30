import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = 'SQL puts SELECT before FROM, so even at its own restaurant you have to order before you get a table.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), roast, 'utf8');
