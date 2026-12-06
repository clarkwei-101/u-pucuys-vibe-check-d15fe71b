import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const cwd = process.cwd();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? cwd + '/output';
mkdirSync(dir, { recursive: true });
const text = 'rusty, like a forked repo nobody commits to';
writeFileSync(join(dir, 'entry.txt'), text, 'utf8');
