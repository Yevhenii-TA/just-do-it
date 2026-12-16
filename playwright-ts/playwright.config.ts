import { defineConfig, devices } from '@playwright/test';

const viewport = { width: 1920, height: 1080 };
const isCI = !!process.env['CI'];

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    viewport,
    deviceScaleFactor: 1,
    launchOptions: {
      args: isCI ? [] : ['--start-maximized'],
    },
  },
  projects: [
    {
      name: 'setup',
      testDir: './auth',
      testMatch: /auth\.setup\.ts$/
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
      viewport,
      deviceScaleFactor: 1
  },
    }
  ],
});
