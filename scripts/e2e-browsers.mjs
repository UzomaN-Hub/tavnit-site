// Runs the browser tests on Firefox, Safari engines and iPhone as well. Works on Windows, macOS and Linux.
import { spawnSync } from 'node:child_process';

const result = spawnSync('pnpm', ['exec', 'playwright', 'test', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, CROSS_BROWSER: '1' },
});
process.exit(result.status ?? 1);
