import { useEffect } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { me, projects } from "../content";
import { usePrefs } from "../prefs";
import { useSheet } from "../components/Layout";
import { Arrow, Button, Cabin, Station } from "../components/ui";

// Balanceo de la cabina: llega a una estación que no existe y se mece hasta quedarse quieta.
const swing = { rotate: [0, 16, -11, 7, -4, 2, 0] };

export default function NotFound() {
  const { t } = usePrefs();
  const open = useSheet();
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate();
  const rock = () => { if (!reduce) animate(scope.current, swing, { duration: 2.2, ease: "easeOut" }); };
  useEffect(() => {
    document.title = `404 | ${me.short}`;
    rock();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="wrap py-14 sm:py-20 lg:py-28">
      {/* El cable llega hasta una estación punteada: la que no existe. Tocarla mece la cabina. */}
      <div aria-hidden onPointerDown={rock} className="relative h-20 max-w-3xl touch-manipulation select-none">
        <div className="absolute inset-x-0 top-0 flex items-center">
          <Station />
          <span className="h-[1.5px] flex-1 bg-ink/80" />
          <span className="h-0 flex-1 border-t-[1.5px] border-dashed border-ink-faint" />
          <span className="block size-3.5 shrink-0 rounded-full border-[3px] border-dashed border-ink-faint" />
        </div>
        <span ref={scope} className="absolute left-1/2 top-[6px] -ml-5 block origin-top">
          <Cabin className="h-11! w-10!" />
        </span>
      </div>

      <p className="mt-6 font-data text-sm text-ink-faint">404</p>
      <h1 className="mt-3 max-w-4xl font-cond text-[clamp(2.8rem,11vw,6.5rem)] leading-[0.88] text-balance">
        {t({ es: "Esta estación no existe.", en: "This station doesn't exist." })}
      </h1>
      <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">{t({ es: "Puede que el enlace esté mal escrito o que la página se haya movido.", en: "The link may be mistyped, or the page may have moved." })}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">{t({ es: "Volver al inicio", en: "Back home" })} <Arrow /></Button>
        <Button variant="ghost" onClick={() => open("contact")} aria-haspopup="dialog">{t({ es: "Escribirme", en: "Get in touch" })}</Button>
      </div>

      <h2 className="mt-16 text-[0.95rem] font-bold sm:mt-20">{t({ es: "Quizá buscabas uno de estos proyectos", en: "Maybe you were looking for one of these projects" })}</h2>
      <ul className="mt-3 grid max-w-3xl gap-1 border-t border-line pt-2">
        {projects.filter((p) => p.featured).map((p) => (
          <li key={p.slug}>
            <Link to={`/proyectos/${p.slug}`} className="group flex min-h-14 items-center gap-4 rounded-xl px-1 py-2 transition-colors hover:bg-surface">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{p.name}</span>
                <span className="block truncate text-sm text-ink-soft">{t(p.kind)}</span>
              </span>
              <Arrow className="text-ink-soft" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
