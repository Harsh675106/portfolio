import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const VENDOR_CHUNKS = {
  react: ["react", "react-dom", "scheduler", "react-router", "react-router-dom", "@remix-run"],
  motion: ["gsap", "@gsap", "lenis", "framer-motion", "motion-dom", "motion-utils"],
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: app changes don't invalidate React or the animation stack.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          for (const [chunk, pkgs] of Object.entries(VENDOR_CHUNKS)) {
            if (pkgs.some((p) => id.includes(`node_modules/${p}/`))) return chunk;
          }
          return undefined;
        },
      },
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "https://harsh-live.onrender.com",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
