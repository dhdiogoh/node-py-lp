import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: parseInt(process.env.PORT || "8080"),
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    // Define variáveis de ambiente que são acessíveis no código
    __DEV__: mode === 'development',
    __PROD__: mode === 'production',
  },
  // Permite o uso de variáveis de ambiente VITE_ no código
  envPrefix: 'VITE_',
}));
