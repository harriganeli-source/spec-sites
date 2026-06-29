import { defineConfig } from "vite";

// Static spec site. `base: "./"` keeps asset paths relative so the built
// `dist/` works when served from any sub-path (e.g. GitHub Pages).
export default defineConfig({
  base: "./",
});
