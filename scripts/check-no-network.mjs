import fs from 'node:fs';
import path from 'node:path';

const ROOTS = ['src/lib', 'src/components/islands'];
const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs']);

const FORBIDDEN_PATTERNS = [
  { name: 'fetch()', regex: /\bfetch\s*\(/g },
  { name: 'XMLHttpRequest', regex: /\bXMLHttpRequest\b/g },
  { name: 'navigator.sendBeacon', regex: /\bnavigator\s*\.\s*sendBeacon\b/g },
  { name: 'WebSocket', regex: /\bWebSocket\b/g },
  { name: 'EventSource', regex: /\bEventSource\b/g },
];

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, results);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/\/\/.*$/gm, '');
}

const violations = [];

for (const root of ROOTS) {
  const files = walk(path.resolve(process.cwd(), root));
  for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    const clean = stripComments(raw);
    const lines = clean.split('\n');
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      for (const pattern of FORBIDDEN_PATTERNS) {
        pattern.regex.lastIndex = 0;
        if (pattern.regex.test(line)) {
          violations.push({
            file: path.relative(process.cwd(), file),
            line: i + 1,
            pattern: pattern.name,
          });
        }
      }
    }
  }
}

if (violations.length > 0) {
  console.error('check:no-network FAILED — forbidden network API found:');
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line} -> ${v.pattern}`);
  }
  process.exit(1);
}

console.log('check:no-network PASSED — 0 network calls in src/lib/ and src/components/islands/.');
