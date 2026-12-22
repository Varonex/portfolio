import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Mets '/<nom-du-repo>/' si ce n'est pas ton repo <pseudo>.github.io
  base: '/portfolio/',
  server: {
    host: true, // Pratique avec Docker (remplace le --host de la commande)
    port: 5173,
    watch: {
      usePolling: true, // Renforce le hot reload dans Docker
    },
  },
});