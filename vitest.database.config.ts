import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: ["tests/integration/profiles.test.ts"],
    testTimeout: 120000,
    retry: 0,
  },
});
