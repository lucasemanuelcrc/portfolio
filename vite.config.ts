import { defineConfig } from 'vite'
import { pagina } from './src/pagina.ts'

export default defineConfig({
  plugins: [{
    name: 'pagina',
    // o conteúdo já vai pronto no HTML: abre rápido e aparece nas buscas
    transformIndexHtml: { order: 'pre', handler: html => html.replace('<!--pagina-->', pagina()) },
  }],
})
