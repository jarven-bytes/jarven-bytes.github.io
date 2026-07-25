import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: '/leiwen1994.github.io/',
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        experience: resolve(root, 'experience/index.html'),
        education: resolve(root, 'education/index.html'),
        credentials: resolve(root, 'credentials/index.html'),
        contact: resolve(root, 'contact/index.html'),
        notFound: resolve(root, '404.html')
      }
    }
  }
});
