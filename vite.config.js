import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// Tiny HTML partials: <!--#include header --> pulls in partials/header.html.
// Attributes like active="about" mark the current nav item.
function partials() {
  return {
    name: 'sumrun-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<!--#include (\w+)([^>]*)-->/g, (_, name, attrs) => {
          let out = readFileSync(resolve(__dirname, 'partials', `${name}.html`), 'utf8');
          const active = /active="([^"]+)"/.exec(attrs)?.[1];
          if (active) out = out.replace(`data-nav="${active}"`, `data-nav="${active}" aria-current="page"`);
          return out;
        });
      },
    },
  };
}

const pages = {
  main: 'index.html',
  about: 'about/index.html',
  services: 'services/index.html',
  projects: 'projects/index.html',
  kolhapur: 'projects/kolhapur-site-works/index.html',
  mukerian: 'projects/mukerian-site-works/index.html',
  clientele: 'clientele/index.html',
  contact: 'contact/index.html',
  notfound: '404.html',
};

export default defineConfig({
  plugins: [partials()],
  build: {
    chunkSizeWarningLimit: 600, // three.js chunk, lazy-loaded on the home page only
    rollupOptions: {
      input: Object.fromEntries(Object.entries(pages).map(([k, v]) => [k, resolve(__dirname, v)])),
    },
  },
});
