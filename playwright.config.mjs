import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  retries: 0,
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:4321/portfolio-6606/',
    channel: process.env.CI ? undefined : 'msedge',
    headless: true,
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321/portfolio-6606/',
    reuseExistingServer: false,
    timeout: 20_000,
  },
});
