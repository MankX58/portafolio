import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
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
      ? { text: t({ es: "Ya ganaste la materia", en: "You've already passed" }), tone: "text-emerald-600" }
      : needed > 5
        ? { text: t({ es: "Ni con 5.0 alcanza", en: "Not even a 5.0 is enough" }), tone: "text-red-600" }
        : needed >= 4
          ? { text: t({ es: "Toca estudiar en serio", en: "Time to study hard" }), tone: "text-amber-600" }
          : { text: t({ es: "Vas bien encaminado", en: "You're on track" }), tone: "text-accent" };

  const setScore = (id, score) => setGrades((gs) => gs.map((g) => (g.id === id ? { ...g, score } : g)));

  return (
    <figure className={bare ? "p-2" : "rounded-[20px] border border-line bg-surface p-4 sm:p-6"}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        {!bare && <span className="text-sm font-semibold">{t({ es: "Mueve las notas: así funciona Mi Semestre", en: "Move the grades: this is how Mi Semestre works" })}</span>}
        <span className="font-mono text-xs text-ink-faint">{t({ es: "Cálculo · 25 %", en: "Calculus · 25%" })}</span>
      </figcaption>

      <div className="grid gap-3">
        {grades.map((g) => (
          <label key={g.id} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm">
            <span className="text-ink-soft">
              {t(g.name)} <span className="font-mono text-xs text-ink-faint">{g.weight}%</span>
            </span>
            <input type="range" min="0" max="5" step="0.1" value={g.score}
              onChange={(e) => setScore(g.id, parseFloat(e.target.value))}
              aria-label={`${t(g.name)} (${g.weight}%)`}
              className="h-6 w-full cursor-pointer accent-accent" />
            <span className="text-right font-mono tabular-nums">{g.score.toFixed(1)}</span>
          </label>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
        <div>
          <p className="text-xs text-ink-faint">{t({ es: "Acumulado (75 %)", en: "So far (75%)" })}</p>
          <p className="font-wide text-3xl font-extrabold tabular-nums tracking-tight">{accumulated.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-ink-faint">{t({ es: "Necesitas en el final", en: "You need on the final" })}</p>
          <motion.p key={needed.toFixed(1)} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            className={`font-wide text-3xl font-extrabold tabular-nums tracking-tight ${verdict.tone}`}>
            {needed <= 0 ? "0.0" : needed > 5 ? "> 5.0" : needed.toFixed(1)}
          </motion.p>
          <p className={`text-xs font-semibold ${verdict.tone}`}>{verdict.text}</p>
        </div>
        {/* La nota que necesitas, sobre la escala de 0 a 5. */}
        <div className={`col-span-2 h-2 overflow-hidden rounded-full bg-line ${verdict.tone}`} aria-hidden>
          <div className="h-full rounded-full bg-current transition-[width] duration-300" style={{ width: `${Math.min(5, Math.max(0, needed)) * 20}%` }} />
        </div>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-ink-soft">
            {t({ es: "Faltas", en: "Absences" })}{" "}
            <span className="font-mono text-xs text-ink-faint">
              {t({ es: `límite ${LIMIT} (${HOURS} h de clase)`, en: `limit ${LIMIT} (${HOURS} class hours)` })}
            </span>
          </p>
          <div className="flex items-center gap-1 font-mono text-sm">
            <button onClick={() => setAbsences((a) => Math.max(0, a - 1))} aria-label={t({ es: "Quitar falta", en: "Remove absence" })}
              className="size-8 rounded-full ring-1 ring-line hover:ring-ink">−</button>
            <span className="w-6 text-center tabular-nums">{absences}</span>
            <button onClick={() => setAbsences((a) => Math.min(LIMIT + 1, a + 1))} aria-label={t({ es: "Agregar falta", en: "Add absence" })}
              className="size-8 rounded-full ring-1 ring-line hover:ring-ink">+</button>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {Array.from({ length: LIMIT }, (_, i) => (
            <span key={i} className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
              i < absences ? (left <= 1 ? "bg-red-500" : "bg-amber-500") : "bg-line"}`} />
          ))}
        </div>
        <p className={`mt-2 text-xs font-semibold ${left < 0 ? "text-red-600" : left <= 1 ? "text-amber-600" : "text-ink-faint"}`} aria-live="polite">
          {left < 0
            ? t({ es: "Perdiste la materia por faltas", en: "You failed the course on absences" })
            : left === 0
              ? t({ es: "Cero faltas seguras: una más y pierdes", en: "Zero safe absences: one more and you fail" })
              : left === 1
                ? t({ es: "Te queda 1 falta segura", en: "1 safe absence left" })
              : t({ es: `Te quedan ${left} faltas seguras`, en: `${left} safe absences left` })}
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-faint">
        {t({ es: "Son las mismas reglas de la app que uso cada semestre. ", en: "These are the same rules as the app I use every term. " })}
        <Link to="/proyectos/mi-semestre" className="font-semibold text-accent hover:underline">
          {t({ es: "Ver el caso de estudio", en: "Read the case study" })}
        </Link>
      </p>
    </figure>
  );
}
