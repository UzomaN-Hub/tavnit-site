import { defineConfig, devices } from '@playwright/test';

// Component tests need a build made with DEV_PAGES=1; normal builds hide /dev/components.
const withDevPages = process.env.DEV_PAGES === '1';

export default defineConfig({
  testDir: 'tests/e2e',
  testIgnore: withDevPages ? ['**/smoke.spec.ts'] : ['**/components.spec.ts'],
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    command: 'node scripts/static-server.mjs',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
