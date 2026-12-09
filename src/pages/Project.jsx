import { lazy, useEffect } from "react";
import { Link, useParams } from "react-router";
import { me, projects } from "../content";
import { usePrefs } from "../prefs";
import { useSheet } from "../components/Layout";
import { Arrow, Button, CableRule, Shot, ext, safeUrl } from "../components/ui";

// Un caso que no existe muestra la 404, que se baja aparte (lleva su propia animación).
const NotFound = lazy(() => import("./NotFound"));

export default function Project() {
  const { slug } = useParams();
  const { t } = usePrefs();
  const open = useSheet();
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];

  useEffect(() => {
    if (p) document.title = `${p.name} | ${me.short}`;
  }, [p]);

  if (!p) return <NotFound />;
  const next = projects[(i + 1) % projects.length];

  // Índice: solo las partes que este caso tiene.
  const parts = [
    p.problem && ["problema", t({ es: "Problema", en: "Problem" })],
    p.built && ["construi", t({ es: "Lo que construí", en: "What I built" })],
    p.decisions && ["decisiones", t({ es: "Decisiones", en: "Decisions" })],
    p.gallery && ["pantallas", t({ es: "Pantallas", en: "Screens" })],
  ].filter(Boolean);
  const go = (e, id) => {
    e.preventDefault();
    const h = document.getElementById(id);
    h.scrollIntoView();
    h.focus({ preventScroll: true });
  };
  const toc = (
    <ul className="flex gap-1.5 lg:flex-col lg:gap-0">
      {parts.map(([id, label]) => (
        <li key={id} className="shrink-0">
          <a href={`#${id}`} onClick={(e) => go(e, id)}
            className="flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-semibold ring-1 ring-line transition-[box-shadow,color] hover:ring-ink lg:-ml-3 lg:rounded-lg lg:px-3 lg:font-normal lg:text-ink-soft lg:ring-0 lg:hover:text-ink">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
  const stack = (
    <div>
      <h2 className="mb-3 text-[0.95rem] font-bold">{t({ es: "Tecnologías", en: "Tech stack" })}</h2>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 font-data text-sm text-ink-soft">
        {p.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </div>
  );

  return (
    <article className="wrap pt-8 pb-16 lg:pt-12 lg:pb-24">
      <Link to="/#proyectos" className="group -ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-[0.95rem] text-ink-soft hover:text-ink">
        <Arrow className="rotate-180" /> {t({ es: "Todos los proyectos", en: "All projects" })}
      </Link>

      <header className="mt-6 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <p className="text-[0.95rem] font-semibold text-accent-text">{t(p.kind)}, {p.year}</p>
          <h1 className="mt-3 font-cond text-[clamp(3rem,13vw,7rem)] leading-[0.86] text-balance">{p.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-soft text-pretty">{t(p.tagline)}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {safeUrl(p.live) && <Button href={safeUrl(p.live)} {...ext}>{t({ es: "Ver en vivo", en: "Live site" })} <Arrow up /></Button>}
          <Button href={safeUrl(p.repo)} {...ext} variant={safeUrl(p.live) ? "ghost" : "primary"}>{t({ es: "Código en GitHub", en: "Code on GitHub" })} <Arrow up /></Button>
        </div>
      </header>

      {p.image && <Shot src={p.image} eager sizes="(min-width: 1280px) 1200px, 100vw" alt={`${p.name}: ${t({ es: "pantalla principal", en: "main screen" })}`} className="mt-10 lg:mt-12" />}

      {p.metrics && (
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-8 sm:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.value + m.label.es}>
              <dt className="font-data text-3xl font-medium leading-none tracking-tight">{m.value}</dt>
              <dd className="mt-2 text-sm leading-snug text-ink-soft">{t(m.label)}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* En el celular el índice queda pegado bajo el encabezado; en PC va en la columna izquierda. */}
      {parts.length > 1 && (
        <nav aria-label={t({ es: "En este caso", en: "In this case" })}
          className="sticky top-[4.25rem] z-40 -mx-5 mt-10 overflow-x-auto border-b border-line bg-paper px-5 py-2 [scrollbar-width:none] lg:hidden">
          {toc}
        </nav>
      )}

      <div className="mt-10 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden space-y-10 lg:sticky lg:top-24 lg:block lg:self-start">
          {parts.length > 1 && (
            <nav aria-label={t({ es: "En este caso", en: "In this case" })}>
              <p className="mb-2 text-[0.95rem] font-bold">{t({ es: "En este caso", en: "In this case" })}</p>
              {toc}
            </nav>
          )}
          {stack}
        </aside>

        <div className="max-w-3xl space-y-16">
          {p.problem && (
            <Block id="problema" title={t({ es: "El problema", en: "The problem" })}>
              <p className="text-lg leading-relaxed text-ink-soft">{t(p.problem)}</p>
            </Block>
          )}

          {p.built && (
            <Block id="construi" title={t({ es: "Lo que construí", en: "What I built" })}>
              <ul className="space-y-3">
                {t(p.built).map((b) => (
                  <li key={b} className="flex gap-4 text-lg leading-relaxed text-ink-soft">
                    <span className="mt-[0.7em] h-[2px] w-4 shrink-0 bg-accent" aria-hidden />{b}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {p.decisions && (
            <Block id="decisiones" title={t({ es: "Decisiones técnicas", en: "Technical decisions" })}>
              <ol className="relative">
                <span aria-hidden className="absolute left-[6.25px] top-2 bottom-2 w-[1.5px] bg-ink/85" />
                {t(p.decisions).map(([title, why]) => (
                  <li key={title} className="relative pb-8 pl-9 last:pb-0">
                    <span aria-hidden className="absolute left-0 top-1.5 block size-3.5 rounded-full border-[3px] border-ink bg-paper" />
                    <p className="text-lg font-bold leading-snug">{title}</p>
                    <p className="mt-1.5 leading-relaxed text-ink-soft">{why}</p>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          {p.gallery && (
            <Block id="pantallas" title={t({ es: "Más pantallas", en: "More screens" })}>
              <div className="grid gap-4">
                {p.gallery.map((src, k) => (
                  <Shot key={src} src={src} contain ratio="h-auto" sizes="(min-width: 1024px) 768px, 100vw"
                    alt={t({ es: `${p.name}: pantalla ${k + 1} de ${p.gallery.length}`, en: `${p.name}: screen ${k + 1} of ${p.gallery.length}` })} />
                ))}
              </div>
            </Block>
          )}

          <div className="lg:hidden">{stack}</div>
        </div>
      </div>

      {/* Cierre: quien llegó hasta aquí tiene a mano cómo escribir. */}
      <section className="mt-20 rounded-2xl bg-surface p-6 ring-1 ring-line sm:p-10">
        <h2 className="max-w-2xl font-cond text-[clamp(2.2rem,8vw,3.75rem)] leading-[0.9] text-balance">
          {t({ es: "¿Te sirve alguien que trabaje así en tu equipo?", en: "Could your team use someone who works like this?" })}
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="accent" onClick={() => open("contact")} aria-haspopup="dialog">{t({ es: "Escribirme", en: "Get in touch" })} <Arrow /></Button>
          <Button variant="ghost" onClick={() => open("cv")} aria-haspopup="dialog">{t({ es: "Descargar CV", en: "Download CV" })}</Button>
        </div>
      </section>

      <Link to={`/proyectos/${next.slug}`} className="group mt-16 block">
        <CableRule label={t({ es: "Siguiente proyecto", en: "Next project" })} />
        <span className="mt-4 flex items-end justify-between gap-6">
          <span className="font-cond text-[clamp(2.6rem,10vw,5rem)] leading-[0.9] transition-colors group-hover:text-accent-text">{next.name}</span>
          <Arrow className="mb-2 size-8 shrink-0" />
        </span>
      </Link>
    </article>
  );
}

function Block({ id, title, children }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} tabIndex={-1} className="mb-6 scroll-mt-[4.5rem] font-cond text-[clamp(2rem,7vw,3rem)] leading-[0.95] outline-none lg:scroll-mt-0">{title}</h2>
      {children}
    </section>
  );
}
