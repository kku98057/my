import { defineConfig } from "@playwright/test";
import { join } from "node:path";

const url = "http://127.0.0.1:3219";
export default defineConfig({
  testDir: "./tests",
  outputDir: "./qa/test-results",
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: url,
    channel: "chrome",
    reducedMotion: "reduce",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 3219",
    url,
    env: { FLUXFORM_DATA_DIR: join(process.cwd(), "qa", "test-data") },
    reuseExistingServer: false,
  },
});
