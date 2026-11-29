// Bump the service-worker cache version so installed phones fetch the new files.
// Usage: npm run bump
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../sw.js', import.meta.url);
const src = readFileSync(path, 'utf8');
const m = src.match(/const CACHE = 'runplan-v(\d+)';/);
if (!m) { console.error('CACHE line not found in sw.js'); process.exit(1); }
const next = Number(m[1]) + 1;
writeFileSync(path, src.replace(m[0], `const CACHE = 'runplan-v${next}';`));
console.log(`sw.js: runplan-v${m[1]} -> runplan-v${next}`);
