import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";

const Prefs = createContext(null);

// Solo valores conocidos: un "fr" o un "azul" guardado por otra app no debe romper el sitio.
function stored(key, allowed, fallback) {
  try {
    const v = localStorage.getItem(key);
    return allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function PrefsProvider({ children }) {
  const [lang, setLang] = useState(() => stored("lang", ["es", "en"], navigator.language?.startsWith("es") ? "es" : "en"));
  const [theme, setTheme] = useState(() =>
    stored("theme", ["light", "dark"], matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    save("lang", lang);
  }, [lang]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    // La barra del navegador del celular sigue el tema elegido, no solo el del sistema.
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = theme === "dark" ? "#101318" : "#f1efe9";
    save("theme", theme);
  }, [theme]);

  // t() acepta un texto { es, en } o un string plano.
  const t = (value) => (value && typeof value === "object" && "es" in value ? value[lang] : value);

  return (
    <Prefs.Provider
      value={{
        lang,
        theme,
        t,
        toggleLang: () => setLang((l) => (l === "es" ? "en" : "es")),
        // El tema nuevo se abre en círculo desde donde hiciste clic (View Transitions); sin soporte, cambia directo.
        toggleTheme: (e) => {
          const flip = () => setTheme((x) => (x === "dark" ? "light" : "dark"));
          if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return flip();
          const root = document.documentElement.style;
          root.setProperty("--vt-x", `${e?.clientX ?? innerWidth / 2}px`);
          root.setProperty("--vt-y", `${e?.clientY ?? 0}px`);
          document.startViewTransition(() => flushSync(flip));
        },
      }}
    >
      {children}
    </Prefs.Provider>
  );
}

export const usePrefs = () => useContext(Prefs);
