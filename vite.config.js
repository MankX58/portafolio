import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";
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

// Al compartir un caso en WhatsApp o LinkedIn, el enlace muestra su título, su descripción y su imagen
// (public/og/<slug>.jpg) en vez de los de la portada: un HTML por caso con sus etiquetas, el resto igual.
const SITE = "https://portafolio-manugv.vercel.app";
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const ogPerRoute = {
  name: "og-por-ruta",
  apply: "build",
  closeBundle() {
    const html = readFileSync("dist/index.html", "utf8");
    for (const p of projects) {
      const title = attr(`${p.name} | ${me.short}`);
      const desc = attr(p.tagline.es);
      const page = html
        .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(/(name="description" content=")[^"]*/, `$1${desc}`)
        .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
        .replace(/(property="og:description" content=")[^"]*/, `$1${desc}`)
        .replace(/(property="og:url" content=")[^"]*/, `$1${SITE}/proyectos/${p.slug}`)
        .replace(/(property="og:image" content=")[^"]*/, `$1${SITE}/og/${p.image ? p.slug : "inicio"}.jpg`);
      mkdirSync(`dist/proyectos/${p.slug}`, { recursive: true });
      writeFileSync(`dist/proyectos/${p.slug}/index.html`, page);
    }
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), cspGuard, ogPerRoute],
  // React y el router cambian poco: en su propio archivo quedan en caché aunque cambie el contenido del sitio.
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: "react", test: /node_modules[\/](react|react-dom|scheduler|react-router)[\/]/ }] } },
    },
  },
  preview: { headers },
});
