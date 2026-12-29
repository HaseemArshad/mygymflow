import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL, channel: "msedge" },
  webServer: {
    command:
      process.env.AUTH_TEST_MODE === "mock"
        ? "node --import ./tests/mock-provider.mjs node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3100"
        : "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
  },
});
