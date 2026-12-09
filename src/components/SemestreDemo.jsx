import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { Minus, Plus } from "@phosphor-icons/react";
import { usePrefs } from "../prefs";

// Demo de Mi Semestre: las mismas reglas que usa la app (final de 25 %, se gana con 3.0,
// límite de faltas = ⌊horas × 0,20 / 2⌋). Mueve las notas y mira cuánto necesitas en el final.
const PASSING = 3.0;
const FINAL_WEIGHT = 25;
const HOURS = 64;
const LIMIT = Math.floor((HOURS * 0.2) / 2);

const neededOnFinal = (grades) =>
  (PASSING - grades.reduce((acc, g) => acc + (g.score * g.weight) / 100, 0)) / (FINAL_WEIGHT / 100);

// bare: sin marco ni título, cuando va dentro de un desplegable que ya lo dice.
export default function SemestreDemo({ bare = false }) {
  const { t } = usePrefs();
  const reduce = useReducedMotion();
  const [grades, setGrades] = useState([
    { id: "p1", name: { es: "Parcial 1", en: "Midterm 1" }, weight: 25, score: 3.2 },
    { id: "seg", name: { es: "Seguimiento", en: "Coursework" }, weight: 25, score: 2.6 },
    { id: "p2", name: { es: "Parcial 2", en: "Midterm 2" }, weight: 25, score: 3.0 },
  ]);
  const [absences, setAbsences] = useState(3);

  const accumulated = grades.reduce((acc, g) => acc + (g.score * g.weight) / 100, 0);
  const needed = neededOnFinal(grades);
  const left = LIMIT - absences;

  const verdict =
    needed <= 0
      ? { text: t({ es: "Ya ganaste la materia", en: "You've already passed" }), tone: "text-ok" }
      : needed > 5
        ? { text: t({ es: "Ni con 5.0 alcanza", en: "Not even a 5.0 is enough" }), tone: "text-bad" }
        : needed >= 4
          ? { text: t({ es: "Toca estudiar en serio", en: "Time to study hard" }), tone: "text-warn" }
          : { text: t({ es: "Vas bien encaminado", en: "You're on track" }), tone: "text-ink" };

  const setScore = (id, score) => setGrades((gs) => gs.map((g) => (g.id === id ? { ...g, score } : g)));
  const shown = needed <= 0 ? "0.0" : needed > 5 ? "> 5.0" : needed.toFixed(1);
  const step = "grid size-11 place-items-center rounded-full ring-1 ring-line transition-transform hover:ring-ink active:scale-95 disabled:opacity-40";

  return (
    <figure className={bare ? "p-2" : "rounded-[20px] border border-line bg-surface p-4 sm:p-6"}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        {!bare && <span className="text-sm font-semibold">{t({ es: "Mueve las notas: así funciona Mi Semestre", en: "Move the grades: this is how Mi Semestre works" })}</span>}
        <span className="font-data text-xs text-ink-faint">{t({ es: "Cálculo · notas de 0 a 5 · se gana con 3.0", en: "Calculus · grades 0 to 5 · pass with 3.0" })}</span>
      </figcaption>

      {/* El resultado va arriba: mientras mueves una nota con el pulgar, sigue a la vista. */}
      <div className="grid grid-cols-2 gap-4 border-b border-line pb-4">
        <div>
          <p className="text-xs text-ink-faint">{t({ es: "Acumulado (75 %)", en: "So far (75%)" })}</p>
          <p className="mt-1 font-data text-3xl font-medium leading-none tracking-tight">{accumulated.toFixed(2)}</p>
        </div>
        <div role="status">
          <p className="text-xs text-ink-faint">{t({ es: "Necesitas en el final", en: "You need on the final" })}</p>
          <motion.p key={shown} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            className={`mt-1 font-data text-3xl font-medium leading-none tracking-tight ${verdict.tone}`}>
            {shown}
          </motion.p>
          <p className={`mt-1.5 text-xs font-semibold ${verdict.tone}`}>{verdict.text}</p>
        </div>
        {/* La nota que necesitas, sobre la escala de 0 a 5. */}
        <div className="col-span-2 h-2 overflow-hidden rounded-full bg-line" aria-hidden>
          <div className={`h-full origin-left rounded-full bg-current transition-transform duration-300 ${verdict.tone === "text-ink" ? "text-accent" : verdict.tone}`}
            style={{ transform: `scaleX(${Math.min(5, Math.max(0, needed)) / 5})` }} />
        </div>
      </div>

      <div className="mt-2 grid">
        {grades.map((g) => (
          <label key={g.id} className="grid grid-cols-[minmax(0,1fr)_2.5rem] items-center gap-x-3 text-sm sm:grid-cols-[7rem_minmax(0,1fr)_2.5rem]">
            <span className="col-span-2 pt-2 text-ink-soft sm:col-span-1 sm:pt-0">
              {t(g.name)} <span className="font-data text-xs text-ink-faint">{g.weight}%</span>
            </span>
            <input type="range" min="0" max="5" step="0.1" value={g.score}
              onChange={(e) => setScore(g.id, parseFloat(e.target.value))}
              aria-label={`${t(g.name)} (${g.weight}%)`}
              className="h-11 w-full cursor-pointer touch-pan-y" />
            <span className="text-right font-data tabular-nums">{g.score.toFixed(1)}</span>
          </label>
        ))}
      </div>

      <div className="mt-3 border-t border-line pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-soft">
            {t({ es: "Faltas", en: "Absences" })}{" "}
            <span className="font-data text-xs text-ink-faint">
              {t({ es: `límite ${LIMIT} (${HOURS} h de clase)`, en: `limit ${LIMIT} (${HOURS} class hours)` })}
            </span>
          </p>
          <div className="flex items-center gap-1 font-data">
            <button type="button" onClick={() => setAbsences((a) => Math.max(0, a - 1))} disabled={absences === 0}
              aria-label={t({ es: "Quitar falta", en: "Remove absence" })} className={step}>
              <Minus className="size-4" weight="bold" aria-hidden />
            </button>
            <span className="w-8 text-center tabular-nums">{absences}</span>
            <button type="button" onClick={() => setAbsences((a) => Math.min(LIMIT + 1, a + 1))} disabled={absences > LIMIT}
              aria-label={t({ es: "Agregar falta", en: "Add absence" })} className={step}>
              <Plus className="size-4" weight="bold" aria-hidden />
            </button>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {Array.from({ length: LIMIT }, (_, i) => (
            <span key={i} className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
              i < absences ? (left <= 1 ? "bg-bad" : "bg-warn") : "bg-line"}`} />
          ))}
        </div>
        <p className={`mt-2 text-xs font-semibold ${left < 0 ? "text-bad" : left <= 1 ? "text-warn" : "text-ink-faint"}`} aria-live="polite">
          {left < 0
            ? t({ es: "Perdiste la materia por faltas", en: "You failed the course on absences" })
            : left === 0
              ? t({ es: "Cero faltas seguras: una más y pierdes", en: "Zero safe absences: one more and you fail" })
              : left === 1
                ? t({ es: "Te queda 1 falta segura", en: "1 safe absence left" })
              : t({ es: `Te quedan ${left} faltas seguras`, en: `${left} safe absences left` })}
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        {t({ es: "Son las mismas reglas de la app que uso cada semestre. ", en: "These are the same rules as the app I use every term. " })}
        <Link to="/proyectos/mi-semestre" className="-my-3 inline-block py-3 font-semibold text-accent-text underline underline-offset-4 hover:decoration-2">
          {t({ es: "Ver el caso de estudio", en: "Read the case study" })}
        </Link>
      </p>
    </figure>
  );
}
