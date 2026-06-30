import path from 'path';
import { defineConfig } from 'vite';

// WARNING: VITE_* environment variables are inlined into the client bundle.
// Restrict your Gemini API key in Google Cloud Console to HTTP referrers
// matching your deployed domain. NEVER commit a real .env file.

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
