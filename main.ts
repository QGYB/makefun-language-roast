import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = "Python's one-item tuple needs a trailing comma. The parentheses showed up to the signing but legally count as witnesses.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), roast, 'utf8');
