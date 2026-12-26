import { basename } from 'node:path'
import { defineConfig } from 'vite'
import { sistemas } from './src/dados.ts'
import { pagina } from './src/pagina.ts'

const paginas = ['index', 'sobre', ...sistemas.map(s => s.id)]

export default defineConfig({
  plugins: [{
    name: 'pagina',
    // o conteúdo já vai pronto no HTML: abre rápido e aparece nas buscas
    transformIndexHtml: { order: 'pre', handler: (html, { filename }) => html.replace('<!--pagina-->', () => pagina(basename(filename, '.html'))) },
  }],
  build: { rollupOptions: { input: paginas.map(p => `${p}.html`) } },
})
