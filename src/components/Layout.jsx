import { createContext, lazy, Suspense, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Link, matchPath, useLocation, useNavigationType } from "react-router";
import { ArrowRight, ArrowUpRight, DownloadSimple, FilePdf, List, MagnifyingGlass, Moon, PaperPlaneTilt, Sun, X } from "@phosphor-icons/react";
import { me, projects } from "../content";
import { usePrefs } from "../prefs";
import ContactList from "./ContactList";
import { sections } from "./sections";
import { Button, Cabin, Mark, Station, ext, safeUrl } from "./ui";

const Palette = lazy(() => import("./Palette"));

// Abre una hoja: "menu", "cv" o "contact". Cualquier botón del sitio puede pedirla.
const SheetContext = createContext(() => {});
export const useSheet = () => useContext(SheetContext);

// Estación actual: la última sección cuyo inicio ya pasó el 40 % de la pantalla. -1 = antes de la primera.
function useStation() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (pathname !== "/") return setActive(-1);
    const onScroll = () => {
      let cur = -1;
      sections.forEach(([id], i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) cur = i;
      });
      if (cur >= 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) cur = sections.length - 1;
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);
  return active;
}

export default function Layout({ children }) {
  const { t } = usePrefs();
  const { hash, key } = useLocation();
  const nav = useNavigationType();
  const [palette, setPalette] = useState(false);
  const [sheet, setSheet] = useState(null);

  // Posición de cada página del historial: «atrás» devuelve a donde estabas (también tras recargar).
  // Una visita nueva (escribir la dirección, abrir un enlace) empieza de cero.
  const pos = useRef(null);
  if (!pos.current) {
    const fresh = typeof window === "undefined" || performance.getEntriesByType("navigation")[0]?.type === "navigate";
    pos.current = { key, last: 0, saved: fresh ? {} : JSON.parse(sessionStorage.getItem("pos") || "{}") };
  }
  useEffect(() => {
    history.scrollRestoration = "manual";
    const s = pos.current;
    const track = () => { s.last = scrollY; };
    const keep = () => sessionStorage.setItem("pos", JSON.stringify({ ...s.saved, [s.key]: s.last }));
    addEventListener("scroll", track, { passive: true });
    addEventListener("pagehide", keep);
    return () => { removeEventListener("scroll", track); removeEventListener("pagehide", keep); };
  }, []);

  // Al cambiar de ruta: volver a la posición guardada, ir al ancla si hay, o arriba.
  // Va antes de pintar, para anotar dónde quedó la página que se va antes de que el navegador la recorte.
  useLayoutEffect(() => {
    const s = pos.current;
    if (s.key !== key) s.saved[s.key] = s.last;
    s.key = key;
    setSheet(null);
    const go = (top) => { s.last = top; scrollTo({ top, behavior: "instant" }); };
    const back = nav === "POP" ? s.saved[key] : undefined;
    if (back != null) return go(back);
    if (!hash) return go(0);
    // La sección puede tardar un momento en existir (la portada aún se está montando).
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++tries > 20) {
        clearInterval(id);
        el?.scrollIntoView();
      }
    }, 50);
    return () => clearInterval(id);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const close = () => setSheet(null);

  return (
    <SheetContext.Provider value={setSheet}>
      <div className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2.5 focus:text-paper">
          {t({ es: "Saltar al contenido", en: "Skip to content" })}
        </a>
        <Header openPalette={() => setPalette(true)} />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ActionBar />
        <MenuSheet open={sheet === "menu"} onClose={close} />
        <CvSheet open={sheet === "cv"} onClose={close} />
        <Sheet open={sheet === "contact"} onClose={close} title={{ es: "Escríbeme", en: "Get in touch" }}>
          <ContactList className="mt-4" />
        </Sheet>
        <Suspense fallback={null}>
          <AnimatePresence>{palette && <Palette close={() => setPalette(false)} />}</AnimatePresence>
        </Suspense>
      </div>
    </SheetContext.Provider>
  );
}

function Header({ openPalette }) {
  const { t } = usePrefs();
  const open = useSheet();
  const active = useStation();
  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="wrap flex h-14 items-center justify-between gap-4 lg:h-16">
        <Link to="/" className="group -ml-1.5 flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-1.5 font-semibold tracking-tight">
          <Mark className="size-8 shrink-0 transition-transform duration-500 group-hover:-rotate-6" />
          <span className="truncate">{me.short}</span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label={t({ es: "Principal", en: "Main" })}>
          {sections.map(([id, label], i) => (
            <Link key={id} to={`/#${id}`} aria-current={i === active ? "location" : undefined}
              className={`flex min-h-11 items-center gap-2 rounded-full px-3 text-[0.92rem] transition-colors hover:text-ink xl:px-4 ${i === active ? "font-semibold text-ink" : "text-ink-soft"}`}>
              <Station on className={`size-2.5 border-2 transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`} />
              {t(label)}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-1 lg:flex">
          <button onClick={openPalette} aria-label={t({ es: "Buscar", en: "Search" })}
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-xs text-ink-faint ring-1 ring-line transition-colors hover:text-ink hover:ring-ink">
            <MagnifyingGlass className="size-3.5" aria-hidden /> <kbd className="font-data">{/Mac|iPhone|iPad/.test(globalThis.navigator?.platform) ? "⌘ K" : "Ctrl K"}</kbd>
          </button>
          <Toggles />
          <Button variant="primary" onClick={() => open("cv")} aria-haspopup="dialog" className="ml-1 min-h-10 px-4 text-sm">
            {t({ es: "Descargar CV", en: "Download CV" })}
          </Button>
        </div>
      </div>
      <Rail />
    </header>
  );
}

// El cable bajo el encabezado: la cabina avanza mientras bajas por la página.
function Rail() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.0005 });
  const x = useTransform(reduce ? scrollYProgress : smooth, (v) => `${v * 100}%`);
  return (
    <div aria-hidden className="pointer-events-none relative h-3 overflow-x-clip">
      <span className="absolute inset-x-0 top-0 h-[1.5px] bg-ink/85" />
      <div className="absolute inset-y-0 left-3 right-6">
        <m.div className="h-full w-full" style={{ x }}>
          <Cabin className="-mt-px h-[14px] w-[13px]" />
        </m.div>
      </div>
    </div>
  );
}

function Toggles() {
  const { t, lang, theme, toggleLang, toggleTheme } = usePrefs();
  return (
    <>
      <IconBtn onClick={toggleLang} label={t({ es: "Switch to English", en: "Cambiar a español" })} lang={lang === "es" ? "en" : "es"}>
        <span className="font-data text-xs font-medium">{lang === "es" ? "EN" : "ES"}</span>
      </IconBtn>
      <IconBtn onClick={toggleTheme} label={t({ es: "Cambiar tema", en: "Toggle theme" })}>
        <m.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="grid">
          {theme === "dark" ? <Sun className="size-[18px]" aria-hidden /> : <Moon className="size-[18px]" aria-hidden />}
        </m.span>
      </IconBtn>
    </>
  );
}

function IconBtn({ children, label, className = "", ...rest }) {
  return (
    <button aria-label={label} title={label} className={`grid size-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink ${className}`} {...rest}>
      {children}
    </button>
  );
}

// Barra para el pulgar (solo en celular y tableta): menú y la acción principal de cada pantalla.
function ActionBar() {
  const { t } = usePrefs();
  const open = useSheet();
  const { pathname } = useLocation();
  const slug = matchPath("/proyectos/:slug", pathname)?.params.slug;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  const next = p && projects[(i + 1) % projects.length];
  const out = p && (safeUrl(p.live) ?? safeUrl(p.repo));
  const base = "flex min-h-[3.25rem] min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-3 text-[0.95rem] font-semibold transition-transform duration-150 active:scale-[0.97]";
  const ghost = `${base} ring-[1.5px] ring-inset ring-line`;
  const accent = `${base} bg-accent text-accent-ink`;
  return (
    <nav aria-label={t({ es: "Acciones rápidas", en: "Quick actions" })}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <button type="button" onClick={() => open("menu")} aria-haspopup="dialog" aria-label={t({ es: "Menú", en: "Menu" })}
          className={`${ghost} w-[3.25rem] flex-none px-0`}>
          <List className="size-6" aria-hidden />
        </button>
        {p ? (
          <>
            <Link to={`/proyectos/${next.slug}`} className={ghost}>
              <span className="truncate">{t({ es: "Siguiente", en: "Next" })}</span> <ArrowRight className="size-4 shrink-0" weight="bold" aria-hidden />
            </Link>
            <a href={out} {...ext} className={accent}>
              <span className="truncate">{p.live ? t({ es: "Ver en vivo", en: "Live site" }) : t({ es: "Código", en: "Code" })}</span> <ArrowUpRight className="size-4 shrink-0" weight="bold" aria-hidden />
            </a>
          </>
        ) : (
          <>
            <button type="button" onClick={() => open("cv")} aria-haspopup="dialog" className={ghost}>
              <FilePdf className="size-5 shrink-0" aria-hidden /> <span className="truncate">CV</span>
            </button>
            <button type="button" onClick={() => open("contact")} aria-haspopup="dialog" className={accent}>
              <PaperPlaneTilt className="size-5 shrink-0" aria-hidden /> <span className="truncate">{t({ es: "Escribirme", en: "Email me" })}</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// Hoja inferior en celular, diálogo centrado en PC. Escape o tocar fuera la cierran; el foco vuelve al botón.
function Sheet({ open, onClose, title, children }) {
  const { t } = usePrefs();
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = [...panel.current.querySelectorAll("a[href], button:not([disabled])")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    };
    addEventListener("keydown", onKey);
    const raf = requestAnimationFrame(() => panel.current?.querySelector("[data-autofocus], a[href], button")?.focus());
    return () => {
      cancelAnimationFrame(raf);
      html.style.overflow = prev;
      removeEventListener("keydown", onKey);
      back?.focus?.({ preventScroll: true });
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const desk = typeof matchMedia !== "undefined" && matchMedia("(min-width: 64rem)").matches;
  return (
    <AnimatePresence>
      {open && (
        <m.div key="sheet" className="fixed inset-0 z-[70] flex items-end justify-center lg:items-center lg:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <div className="absolute inset-0 bg-ink/45" onClick={onClose} aria-hidden />
          <m.div ref={panel} role="dialog" aria-modal="true" aria-label={t(title)}
            className="relative max-h-[88dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[1.5rem] bg-raised px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] ring-1 ring-line lg:rounded-[1.5rem] lg:pb-6"
            initial={desk ? { y: 16, opacity: 0 } : { y: "100%" }} animate={{ y: 0, opacity: 1 }} exit={desk ? { y: 16, opacity: 0 } : { y: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
            <span className="mx-auto mb-2 block h-1 w-10 rounded-full bg-line lg:hidden" aria-hidden />
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-cond text-[2rem] leading-none">{t(title)}</h2>
              <button type="button" onClick={onClose} aria-label={t({ es: "Cerrar", en: "Close" })}
                className="-mr-2 grid size-11 place-items-center rounded-full text-ink-soft hover:bg-surface hover:text-ink">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            {children}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

function MenuSheet({ open, onClose }) {
  const { t, lang, theme, toggleLang, toggleTheme } = usePrefs();
  const active = useStation();
  return (
    <Sheet open={open} onClose={onClose} title={{ es: "Menú", en: "Menu" }}>
      <nav aria-label={t({ es: "Secciones", en: "Sections" })}>
        <ul className="mt-2">
          {sections.map(([id, label], i) => (
            <li key={id}>
              <Link to={`/#${id}`} onClick={onClose} aria-current={i === active ? "location" : undefined}
                className="flex min-h-14 items-center gap-4 border-b border-line font-cond text-[1.9rem] leading-none">
                <Station on={i === active} />
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Segmented label={t({ es: "Idioma", en: "Language" })} value={lang} onChange={toggleLang}
          options={[["es", "Español", "es"], ["en", "English", "en"]]} />
        <Segmented label={t({ es: "Tema", en: "Theme" })} value={theme} onChange={toggleTheme}
          options={[["light", t({ es: "Claro", en: "Light" })], ["dark", t({ es: "Oscuro", en: "Dark" })]]} />
      </div>
    </Sheet>
  );
}

// Dos opciones, una elegida. Tocar la otra la cambia.
function Segmented({ label, value, onChange, options }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm font-semibold text-ink-soft">{label}</p>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-surface p-1">
        {options.map(([v, name, lang]) => (
          <button key={v} type="button" lang={lang} aria-pressed={v === value} onClick={(e) => v !== value && onChange(e)}
            className={`min-h-11 rounded-full text-[0.95rem] font-semibold transition-colors ${v === value ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"}`}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function CvSheet({ open, onClose }) {
  const { t, lang } = usePrefs();
  const files = [["es", "Español"], ["en", "English"]].sort(([a]) => (a === lang ? -1 : 1));
  return (
    <Sheet open={open} onClose={onClose} title={{ es: "Hoja de vida", en: "Résumé" }}>
      <p className="mt-1 text-sm text-ink-soft">{t({ es: "PDF de 2 páginas. Elige el idioma.", en: "Two-page PDF. Pick a language." })}</p>
      <ul className="mt-4 grid gap-2">
        {files.map(([k, name], i) => (
          <li key={k}>
            <a href={me.cv[k]} {...ext} onClick={onClose} data-autofocus={i === 0 || undefined}
              className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl px-4 ring-1 ring-line transition-[box-shadow,transform] hover:ring-ink active:scale-[0.99]">
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block font-data text-xs text-ink-faint">{me.cv[k].split("/").pop()}</span>
              </span>
              <DownloadSimple className="size-5 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 text-sm text-ink-faint lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <Mark className="size-9 shrink-0 text-ink" />
          <p>
            © {new Date().getFullYear()} {me.name} · {t({ es: "Diseñado y programado por mí con React, Tailwind y React Router.", en: "Designed and coded by me with React, Tailwind and React Router." })}
          </p>
        </div>
        <div className="flex gap-6">
          <a className="inline-flex min-h-11 items-center hover:text-ink" href={safeUrl(me.github)} {...ext}>GitHub</a>
          <a className="inline-flex min-h-11 items-center hover:text-ink" href={safeUrl(me.linkedin)} {...ext}>LinkedIn</a>
          <a className="inline-flex min-h-11 items-center hover:text-ink" href={`mailto:${me.email}`}>{t({ es: "Correo", en: "Email" })}</a>
        </div>
      </div>
    </footer>
  );
}
