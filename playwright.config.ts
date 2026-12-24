import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4280';

export default defineConfig({
  testMatch: 'e2e.spec.ts',
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  use: { baseURL },
  webServer: {
    command: 'swa start build --swa-config-location build --host 127.0.0.1 --port 4280',
    url: baseURL,
  },
});
