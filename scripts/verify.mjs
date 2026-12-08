import { spawnSync } from 'node:child_process';

const isRelease = process.argv.includes('--release');

const steps = [
  { name: 'astro check', args: ['node_modules/astro/bin/astro.mjs', 'check'] },
  { name: 'tsc --noEmit', args: ['node_modules/typescript/bin/tsc', '--noEmit'] },
  { name: 'eslint', args: ['node_modules/eslint/bin/eslint.js', '.'] },
  { name: 'vitest run', args: ['node_modules/vitest/vitest.mjs', 'run'] },
  { name: 'check:no-network', args: ['scripts/check-no-network.mjs'] },
  { name: 'astro build', args: ['node_modules/astro/bin/astro.mjs', 'build'] },
  { name: 'seo:audit', args: ['scripts/seo-audit.mjs'] },
  {
    name: isRelease ? 'seo:guard --release' : 'seo:guard',
    args: isRelease ? ['scripts/seo-guard.mjs', '--release'] : ['scripts/seo-guard.mjs'],
  },
];

const results = [];

for (const step of steps) {
  const started = Date.now();
  console.log(`\n=== [${step.name}] ===`);
  const proc = spawnSync(process.execPath, step.args, {
    stdio: 'inherit',
  });
  const ms = Date.now() - started;
  results.push({ name: step.name, ok: proc.status === 0, ms });

  if (proc.status !== 0) {
    console.error(`\nVerification stopped at "${step.name}" (exit code ${proc.status ?? 1}).`);
    process.exit(proc.status ?? 1);
  }
}

console.log('\n=== Verification Summary ===');
for (const r of results) {
  console.log(`  PASS  ${r.name.padEnd(22)} (${(r.ms / 1000).toFixed(2)}s)`);
}
