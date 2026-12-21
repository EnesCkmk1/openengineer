import { spawnSync } from 'node:child_process';

// Must match the URL in packages/api/src/server.integration.test.ts.
const testDatabaseUrl = 'postgresql://openengineer:openengineer@127.0.0.1:5432/openengineer_test';

const result = spawnSync('npm', ['run', 'db:migrate'], {
  stdio: 'inherit',
  env: { ...process.env, DATABASE_URL: testDatabaseUrl },
  shell: process.platform === 'win32',
});
process.exit(result.status ?? 1);
