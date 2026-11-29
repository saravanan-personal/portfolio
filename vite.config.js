import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the build work on username.github.io and on project pages
export default defineConfig({ plugins: [react()], base: "./" });
