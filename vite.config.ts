import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

try {
  process.loadEnvFile(".env.defaults");
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, host: "0.0.0.0" },
  preview: { port: 3000, host: "0.0.0.0" },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    exclude: ["e2e/**", "node_modules/**", "dist/**"],
    coverage: { provider: "v8", reporter: ["text", "json-summary"] },
  },
});
