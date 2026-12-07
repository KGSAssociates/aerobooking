import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';
const output = '.payment-test-build';
try {
  const compile = spawnSync('node', ['node_modules/typescript/bin/tsc', '--target', 'ES2020', '--module', 'commonjs', '--moduleResolution', 'node', '--esModuleInterop', '--skipLibCheck', '--strict', '--outDir', output, 'lib/payments/model.ts', 'lib/payments/server.ts', 'lib/payments/bookings.ts', 'lib/payments/inventory.ts', 'lib/payments/webhooks.ts'], { stdio: 'inherit' });
  if (compile.status !== 0) process.exitCode = compile.status || 1;
  else {
    const tests = spawnSync('node', ['--conditions=react-server', '--test', 'tests/payments.test.cjs'], { stdio: 'inherit' });
    process.exitCode = tests.status || 0;
  }
} finally { rmSync(output, { recursive: true, force: true }); }
