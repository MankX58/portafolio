import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Las cabeceras viven en vercel.json; `npm run preview` sirve dist/ con las mismas para probarlas en local.
// (En Vercel la CSP no se aplica a /cv/*.pdf, para no interferir con el visor de PDF del navegador.)
const vercel = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url), "utf8"));
const headers = Object.fromEntries(vercel.headers.flatMap((rule) => rule.headers.map((h) => [h.key, h.value])));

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

export default defineConfig({
  plugins: [react(), tailwindcss(), cspGuard],
  // React y el router cambian poco: en su propio archivo quedan en caché aunque cambie el contenido del sitio.
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: "react", test: /node_modules[\/](react|react-dom|scheduler|react-router)[\/]/ }] } },
    },
  },
  preview: { headers },
});
