import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// SINGLE_FILE=1 -> tout est inliné dans un seul index.html, ouvrable par
// double-clic (file://). Sans ce drapeau, build classique pour un hébergeur.
// Un script type="module" externe est bloqué par CORS en file:// : c'est
// pour ça que la version « double-clic » doit être inlinée.
const single = process.env.SINGLE_FILE === '1';

export default defineConfig({
  base: './',
  plugins: [react(), ...(single ? [viteSingleFile()] : [])],
  build: {
    outDir: single ? 'dist-standalone' : 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    // en mode fichier unique, les fontes doivent être inlinées en base64
    // (le plugin singlefile n'inline que le JS/CSS, pas les binaires)
    assetsInlineLimit: single ? 64 * 1024 : 4096,
  },
});
