import { defineConfig } from '@playwright/test';

// Uses the Chrome already on this computer, so no browser download is needed.
export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  workers: 4,
  timeout: 20_000,
  use: { baseURL: 'http://localhost:4180', channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
  webServer: { command: 'node scripts/serve.mjs', url: 'http://localhost:4180', reuseExistingServer: true },
});
