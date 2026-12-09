// Solo enlaces web, correo o rutas internas: un "javascript:" pegado por error en content.js no llega a la página.
export function safeUrl(url) {
  if (typeof url !== "string") return undefined;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    return ["https:", "http:", "mailto:"].includes(new URL(url).protocol) ? url : undefined;
  } catch {
    return undefined;
  }
}

// Atributos de todo enlace que abre otra pestaña.
export const ext = { target: "_blank", rel: "noopener noreferrer" };

// Abre en otra pestaña sin darle acceso a esta (window.opener).
export const openExternal = (url) => {
  const safe = safeUrl(url);
  if (safe) window.open(safe, "_blank", "noopener,noreferrer");
};
