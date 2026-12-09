import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { me, projects } from "./src/content.js";

// Las cabeceras viven en vercel.json; `npm run preview` sirve dist/ con las mismas para probarlas en local.
// (En Vercel la CSP no se aplica a /cv/*.pdf, para no interferir con el visor de PDF del navegador.)
const vercel = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url), "utf8"));
// (La caché larga de /assets no se copia: en local haría que el navegador guarde index.html para siempre.)
const headers = Object.fromEntries(vercel.headers.filter((rule) => !rule.source.startsWith("/assets")).flatMap((rule) => rule.headers.map((h) => [h.key, h.value])));

// Si alguien cambia el script del tema en index.html, la CSP lo bloquearía en producción sin avisar: el build falla antes.
const cspGuard = {
  name: "csp-inline-script-hash",
  apply: "build",
  transformIndexHtml(html) {
    const csp = headers["Content-Security-Policy"];
    for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      const hash = `'sha256-${createHash("sha256").update(code).digest("base64")}'`;
      if (!csp.includes(hash)) throw new Error(`El script en línea de index.html cambió: pon ${hash} en la CSP de vercel.json.`);
    }
  },
};

// Cada página sale del build ya pintada (en español), para que se vea antes de que baje y corra el JS:
// la portada en dist/index.html y cada caso en dist/proyectos/<slug>/index.html, este con su título,
// descripción e imagen para compartir (public/og/<slug>.jpg) en WhatsApp o LinkedIn.
// El script de index.html la esconde si la ruta o el idioma no coinciden; React la reemplaza al montar.
const SITE = "https://portafolio-manugv.vercel.app";
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const prerender = {
  name: "paginas-pintadas",
  apply: "build",
  async closeBundle() {
    // Caché aparte y sin preoptimizar: no toca la de `npm run dev` si está corriendo.
    const server = await createServer({
      configFile: false, plugins: [react()], appType: "custom", logLevel: "error", cacheDir: "node_modules/.vite-prerender",
      optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false },
    });
    try {
      const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
      const base = readFileSync("dist/index.html", "utf8");
      // La letra de los titulares se pide de una vez, junto con el CSS: así cambia antes de que la página se mueva.
      const font = readdirSync("dist/assets").find((f) => /^archivo-latin.*\.woff2$/.test(f));
      const head = font ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>
  </head>` : "</head>";
      // Los estilos en línea los bloquearía la CSP: el cuadro inicial va sin ellos y React los pone al montar.
      const page = (html, url) => html
        .replace('<html lang="es">', () => `<html lang="es" data-ruta="${url}">`)
        .replace("</head>", () => head)
        .replace('<div id="root"></div>', () => `<div id="root">${render(url).replace(/ style="[^"]*"/g, "")}</div>`);
      writeFileSync("dist/index.html", page(base, "/"));
      for (const p of projects) {
        const title = attr(`${p.name} | ${me.short}`);
        const desc = attr(p.tagline.es);
        const html = base
          .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
          .replace(/(name="description" content=")[^"]*/, (_, a) => a + desc)
          .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + title)
          .replace(/(property="og:description" content=")[^"]*/, (_, a) => a + desc)
          .replace(/(property="og:url" content=")[^"]*/, (_, a) => `${a}${SITE}/proyectos/${p.slug}`)
          .replace(/(property="og:image" content=")[^"]*/, (_, a) => `${a}${SITE}/og/${p.image ? p.slug : "inicio"}.jpg`);
        mkdirSync(`dist/proyectos/${p.slug}`, { recursive: true });
        writeFileSync(`dist/proyectos/${p.slug}/index.html`, page(html, `/proyectos/${p.slug}`));
      }
    } finally {
      await server.close();
    }
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), cspGuard, prerender],
  // React y el router cambian poco: en su propio archivo quedan en caché aunque cambie el contenido del sitio.
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: "react", test: /node_modules[\/](react|react-dom|scheduler|react-router)[\/]/ }] } },
    },
  },
  preview: { headers },
});
