// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  redirects: {
    '/corporate-legal-iso': '/corporate-legal',
  },

  // Listen on IPv4 so http://localhost:4321 and http://127.0.0.1:4321 both open
  // (on Windows, the default "localhost" binds to IPv6 ::1 only).
  server: {
    host: '127.0.0.1',
    port: 4321,
  },

  vite: {
    plugins: [tailwindcss()]
  }
});