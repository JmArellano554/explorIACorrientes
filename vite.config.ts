import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  server: {
    proxy: {
      "/api/gemini": "http://localhost:3001",
    },
    allowedHosts: [
      "07a65ee17908.ngrok-free.app",
      "09adc072ac5a.ngrok-free.app",
    ],
  },
});
