import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: this must match your repo name exactly (case-sensitive),
// because the site is served at https://<username>.github.io/Unbound_DAO/
export default defineConfig({
  plugins: [react()],
  base: "/Unbound_DAO/",
});
