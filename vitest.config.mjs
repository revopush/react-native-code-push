import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    include: ["bin/test.js"],
    // Setup and the hooks build and install apps on emulators: they get the 100 minutes mocha's suite timeout gave them
    testTimeout: 100 * 60 * 1000,
    hookTimeout: 100 * 60 * 1000,
  },
});
