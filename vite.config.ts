import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { rulesPagePlugin } from "./tools/rulebook/rulesPagePlugin.ts";

export default defineConfig({
  plugins: [react(), rulesPagePlugin()],
  build: {
    outDir: "dist/client",
    emptyOutDir: true,
    manifest: true,
  },
});
