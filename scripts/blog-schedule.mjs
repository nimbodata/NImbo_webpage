/*
  Publicación programada, del lado del build: reemplaza src/data/blog.js por un módulo que trae
  SOLO los posts con fecha <= hoy (America/Argentina/Buenos_Aires). Así el contenido de los posts
  futuros no viaja en el bundle del navegador ni en el del prerender, y no depende del reloj del
  dispositivo. El listado, las páginas, el prerender y el sitemap salen todos de la misma lista.
  El archivo completo (con SCHEDULE) sigue en src/data/blog.js; este plugin lo evalúa en Node.
*/
import { pathToFileURL } from 'node:url'

export function blogSchedulePlugin() {
  return {
    name: 'blog-schedule',
    enforce: 'pre',
    async transform(code, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('/src/data/blog.js')) return null
      const url = `${pathToFileURL(file).href}?t=${Date.now()}`
      const { publicados } = await import(/* @vite-ignore */ url)
      const lista = publicados()
      return {
        code:
          `export const posts = ${JSON.stringify(lista)}\n` +
          `export function getPost(slug) {\n  return posts.find((p) => p.slug === slug) ?? null\n}\n`,
        map: null,
      }
    },
  }
}
