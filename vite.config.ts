import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
  // base: "/Game-Hub/",
  build: {
    outDir: "build", // Optional: if you prefer 'build' instead of 'dist'
  },
  plugins: [react(), tsconfigPaths()],
});
