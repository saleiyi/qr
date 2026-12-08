import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/marketing',
  workers: 1,
  fullyParallel: false,
  timeout: process.env.MARKETING_ORIGIN ? 240000 : 60000,
  expect: { timeout: 10000 },
  reporter: 'list',
  outputDir: '.superpowers/marketing-test-results',
  use: {
    baseURL: process.env.MARKETING_ORIGIN ?? 'http://127.0.0.1:8794',
    channel: 'chrome',
    viewport: { width: 1440, height: 1000 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    ...(process.env.MARKETING_PROXY ? { proxy: { server: process.env.MARKETING_PROXY } } : {}),
  },
  webServer: process.env.MARKETING_ORIGIN
    ? undefined
    : {
        command:
          'node node_modules/wrangler/bin/wrangler.js pages dev dist --port 8794 --ip 127.0.0.1',
        url: 'http://127.0.0.1:8794',
        timeout: 60000,
        reuseExistingServer: true,
        env: {
          WRANGLER_SEND_METRICS: 'false',
          WRANGLER_LOG_PATH: '.superpowers/marketing-wrangler.log',
        },
      },
});
