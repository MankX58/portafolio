import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { me, projects } from "../content";
import { usePrefs } from "../prefs";
import { Arrow, openExternal, useCopyEmail } from "./ui";
import { sections } from "./sections";

// Paleta de comandos (Ctrl/Cmd K): se carga solo cuando alguien la abre.
export default function Palette({ close }) {
  const { t, lang, toggleLang, toggleTheme } = usePrefs();
  const navigate = useNavigate();
  const [, copy] = useCopyEmail();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);

  const actions = useMemo(() => [
    ...projects.map((p) => ({ label: p.name, hint: t(p.kind), run: () => navigate(`/proyectos/${p.slug}`) })),
    ...sections.map(([id, label]) => ({ label: t(label), hint: t({ es: "Sección", en: "Section" }), run: () => navigate(`/#${id}`) })),
    { label: t({ es: "Copiar correo", en: "Copy email" }), hint: me.email, run: copy },
    { label: t({ es: "Descargar CV (ES)", en: "Download CV (ES)" }), hint: "PDF", run: () => openExternal(me.cv.es) },
    { label: t({ es: "Descargar CV (EN)", en: "Download CV (EN)" }), hint: "PDF", run: () => openExternal(me.cv.en) },
    { label: "GitHub", hint: "MankX58", run: () => openExternal(me.github) },
    { label: "LinkedIn", hint: me.name, run: () => openExternal(me.linkedin) },
    { label: lang === "es" ? "Switch to English" : "Cambiar a español", hint: "ES / EN", run: toggleLang },
    { label: t({ es: "Cambiar tema", en: "Toggle theme" }), hint: t({ es: "Claro / oscuro", en: "Light / dark" }), run: toggleTheme },
  ], [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = actions.filter((a) => `${a.label} ${a.hint}`.toLowerCase().includes(q.toLowerCase()));
  const run = (a) => { a.run(); close(); };

  useEffect(() => {
    input.current?.focus();
  }, []);

  const onKey = (e) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && list[sel]) run(list[sel]);
  };

  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-start justify-center bg-ink/40 px-4 pt-[15vh]"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onMouseDown={close}>
      <motion.div role="dialog" aria-modal="true" aria-label={t({ es: "Buscar", en: "Search" })}
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-raised shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)] ring-1 ring-line"
        initial={{ y: -10 }} animate={{ y: 0 }} exit={{ y: -10 }} transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }}
          aria-label={t({ es: "Buscar", en: "Search" })}
          placeholder={t({ es: "Ir a un proyecto, copiar correo, descargar CV", en: "Jump to a project, copy email, download CV" })}
          className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-ink-faint" />
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label={t({ es: "Resultados", en: "Results" })}>
          {list.map((a, i) => (
            <li key={a.label} role="option" aria-selected={i === sel}>
              <button onClick={() => run(a)} onMouseEnter={() => setSel(i)}
                className={`group flex min-h-11 w-full items-center justify-between gap-4 rounded-lg px-3 text-left text-sm ${i === sel ? "bg-surface text-ink" : "text-ink-soft"}`}>
                <span>{a.label}</span>
                <span className="flex items-center gap-2 truncate text-xs text-ink-faint">{a.hint} {i === sel && <Arrow />}</span>
              </button>
            </li>
          ))}
          {!list.length && <li className="px-3 py-6 text-center text-sm text-ink-faint">{t({ es: `No encontré «${q}». Prueba con el nombre de un proyecto, «CV» o «correo».`, en: `No match for “${q}”. Try a project name, “CV” or “email”.` })}</li>}
        </ul>
      </motion.div>
    </motion.div>
  );
}
