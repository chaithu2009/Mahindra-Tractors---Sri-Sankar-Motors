import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('vite/preload-helper') || id.includes('vite/modulepreload-polyfill')) return 'react-vendor';
          if (!id.includes('node_modules')) return undefined;
          if (/node_modules\/(react|react-dom|scheduler|object-assign|use-sync-external-store)\//.test(id)) return 'react-vendor';
          // 3D stack is loaded lazily (only when Scene 2 / Scene 3 approach the viewport)
          if (/node_modules\/(three|three-stdlib|@react-three|maath|meshline|camera-controls|troika[^/]*|detect-gpu|suspend-react|zustand|its-fine|react-use-measure|react-reconciler|stats\.js|tunnel-rat|hls\.js|bidi-js|webgl-sdf-generator|potpack|@monogrid|@mediapipe|utility-types)\//.test(id)) return 'three';
          if (/node_modules\/(gsap|framer-motion)\//.test(id)) return 'motion';
          if (/node_modules\/(react-router|react-router-dom|@remix-run)\//.test(id)) return 'router';
          return undefined;
        },
      },
    },
  },
});