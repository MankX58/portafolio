import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Link } from "react-router";
import { FilePdf, Graph } from "@phosphor-icons/react";
import { certs, facts, me, principles, projects, skills, timeline } from "../content";
import { usePrefs } from "../prefs";
import ContactList from "../components/ContactList";
import { useSheet } from "../components/Layout";
import { Arrow, Button, Cabin, CableRule, SectionHead, Shot, Station, ext, pic, safeUrl } from "../components/ui";


// En el celular la captura se acerca a lo que prueba el proyecto. Mis Finanzas y Mi Semestre no: su portada es una pieza con texto y acercarla lo cortaría.
const focus = { "esman-parfum": "72% 40%", "dilo-con-hechos": "80% 38%", blissens: "40% 70%" };

export default function Home() {
  const { t, lang } = usePrefs();
  useEffect(() => void (document.title = `${me.short} | ${t(me.role)}`), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Hero />
      <Work />
      <Skills />
      <About />
      <Contact />
    </>
  );
}

function Hero() {
  const { t } = usePrefs();
  const open = useSheet();
  return (
    <section className="wrap pt-8 pb-6 sm:pt-12 lg:pt-16 lg:pb-12">
      <div className="flex items-center gap-3.5">
        <img {...pic("/manuel.jpg", "56px")} alt="" loading="lazy" className="size-14 shrink-0 rounded-2xl object-cover object-[50%_28%]" />
        <div className="min-w-0 leading-snug">
          <p className="text-lg font-semibold tracking-tight">{me.name}</p>
          <p className="text-[0.95rem] text-ink-soft">{t(me.role)}, {t(me.location)}</p>
        </div>
      </div>

      {/* Sin animación de entrada: es lo primero que se pinta. */}
      <h1 className="mt-8 font-cond text-[clamp(3.1rem,14.5vw,8.5rem)] leading-[0.86] lg:mt-12 lg:text-[clamp(5rem,9.2vw,8.25rem)]">
        {t(me.headline).map((line) => <span key={line} className="block">{line}</span>)}
      </h1>
      <div className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-14">
        <div>
          <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold leading-snug">
            <Station on className="mt-[0.2rem]" /> {t(me.status)}
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink-soft text-pretty">{t(me.intro)}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/#proyectos">{t({ es: "Ver proyectos", en: "See my work" })} <Arrow /></Button>
          <Button variant="ghost" onClick={() => open("cv")} aria-haspopup="dialog">{t({ es: "Descargar CV", en: "Download CV" })}</Button>
        </div>
      </div>

      <Stations />
    </section>
  );
}

// Cuánto sube cada estación en PC (2,5 rem por escalón). En clases y no en style: así el HTML
// pregenerado no necesita estilos en línea (la CSP los bloquea).
const RISE = ["lg:pt-0 [--rise:0rem]", "lg:pt-[2.5rem] [--rise:2.5rem]", "lg:pt-[5rem] [--rise:5rem]", "lg:pt-[7.5rem] [--rise:7.5rem]", "lg:pt-[10rem] [--rise:10rem]"];

// Las cifras son estaciones de un cable: vertical en el celular, en diagonal (subiendo) en PC.
// Al cargar, la cabina sale de la primera estación y llega a la última. Una sola vez.
function Stations() {
  const { t } = usePrefs();
  const reduce = useReducedMotion();
  const box = useRef(null);
  const [geo, setGeo] = useState(null);
  const last = facts.length - 1;

  useLayoutEffect(() => {
    const el = box.current;
    const measure = () => {
      const c = el.getBoundingClientRect();
      const dots = [...el.querySelectorAll("[data-stop]")].map((d) => {
        const r = d.getBoundingClientRect();
        return { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top };
      });
      const [a, b] = [dots[0], dots.at(-1)];
      const diagonal = b.x - a.x > 8;
      const at = (x) => a.y + ((x - a.x) * (b.y - a.y)) / (b.x - a.x);
      setGeo({ a, b, line: diagonal ? [0, at(0), c.width, at(c.width)] : [a.x, a.y - 6, b.x, b.y] });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="relative mt-14 lg:mt-20">
      {geo && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
          <line x1={geo.line[0]} y1={geo.line[1]} x2={geo.line[2]} y2={geo.line[3]} stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
      )}
      <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-0">
        {facts.map((f, i) => (
          <li key={i} className={`relative pl-10 lg:pl-0 ${RISE[last - i]}`}>
            <span data-stop className="absolute left-0 top-1 lg:top-[var(--rise)]"><Station on={i === last} /></span>
            <div className="lg:pt-7 lg:pl-7 lg:pr-4">
              <p className="font-data text-2xl font-medium leading-none tracking-tight">{f.value}</p>
              <p className="mt-1.5 max-w-[24ch] text-[0.95rem] leading-snug text-ink-soft">{t(f.label)}</p>
            </div>
          </li>
        ))}
      </ol>
      {geo && (
        <m.span aria-hidden className="pointer-events-none absolute" style={{ left: geo.a.x - 10, top: geo.a.y }}
          initial={reduce ? false : { x: 0, y: 0 }} animate={{ x: geo.b.x - geo.a.x, y: geo.b.y - geo.a.y }}
          transition={{ delay: 0.5, duration: 1.8, ease: [0.45, 0, 0.15, 1] }}>
          <Cabin />
        </m.span>
      )}
    </div>
  );
}

function ExtLinks({ p, className = "" }) {
  const { t } = usePrefs();
  return (
    <div className={`flex flex-wrap items-center gap-x-6 ${className}`}>
      {safeUrl(p.live) && (
        <a href={safeUrl(p.live)} {...ext} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold hover:text-accent-text">
          {t({ es: "Ver en vivo", en: "Live site" })} <Arrow up />
        </a>
      )}
      <a href={safeUrl(p.repo)} {...ext} className="group inline-flex min-h-11 items-center gap-1.5 text-ink-soft hover:text-ink">
        {t({ es: "Código", en: "Code" })} <Arrow up />
      </a>
    </div>
  );
}

const caseUrl = (p) => `/proyectos/${p.slug}`;

// Un solo formato para cada proyecto: estación en el cable, captura primero (en el celular), nombre, prueba y enlaces.
function Featured({ p, lead }) {
  const { t } = usePrefs();
  const shot = (
    <Link to={caseUrl(p)} tabIndex={-1} aria-hidden className="group block">
      <Shot src={p.image} focus={focus[p.slug]} hover ratio="aspect-[4/3] sm:aspect-[16/10]"
        sizes={focus[p.slug] ? "(min-width: 1024px) 720px, 165vw" : "(min-width: 1024px) 720px, 100vw"} />
    </Link>
  );
  return (
    <article>
      <CableRule label={t(p.kind)} />
      <div className={`mt-6 grid gap-6 lg:items-center lg:gap-14 ${lead ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"}`}>
        <div className="lg:order-2">{shot}</div>
        <div>
          <h3 className={`font-cond leading-[0.9] ${lead ? "text-[clamp(2.8rem,12vw,5.5rem)]" : "text-[clamp(2.4rem,10vw,4.25rem)]"}`}>
            <Link to={caseUrl(p)} className="hover:text-accent-text">{p.name}</Link>
          </h3>
          {p.label && <p className="mt-3 text-[0.95rem] font-semibold text-accent-text">{t(p.label)}</p>}
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-ink-soft text-pretty">{t(p.tagline)}</p>
          <dl className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-4">
            {p.metrics.slice(0, lead ? 4 : 2).map((m, k) => (
              <div key={m.value + m.label.es} className={k > 1 ? "hidden sm:block" : undefined}>
                <dt className="font-data text-2xl font-medium leading-none tracking-tight">{m.value}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-ink-soft">{t(m.label)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-x-6">
            <Link to={caseUrl(p)} className="group inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
              {t({ es: "Leer caso de estudio", en: "Read case study" })} <Arrow />
            </Link>
            <ExtLinks p={p} />
          </div>
        </div>
      </div>
    </article>
  );
}

function Work() {
  const { t } = usePrefs();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="proyectos" className="wrap py-16 sm:py-24 lg:py-32">
      <SectionHead title={t({ es: "Proyectos que alguien usa", en: "Projects someone uses" })}
        kicker={t({
          es: "Todos tienen código abierto y un caso de estudio con el problema, lo que construí y por qué. Los que están publicados tienen demo en vivo.",
          en: "All of them have open code and a case study with the problem, what I built and why. The published ones have a live demo.",
        })} />

      <div className="grid gap-20 sm:gap-28">
        {featured.map((p, i) => <Featured key={p.slug} p={p} lead={i === 0} />)}
      </div>

      <div className="mt-20 sm:mt-28">
        <h3 className="font-cond text-[clamp(2rem,7vw,3rem)] leading-[0.95]">{t({ es: "Más casos de estudio", en: "More case studies" })}</h3>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-line py-5 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <Link to={caseUrl(p)} tabIndex={-1} aria-hidden className="group block self-start">
                <Shot src={p.thumb ?? p.image} ratio="aspect-[4/3]" sizes="(min-width: 640px) 320px, 40vw" hover />
              </Link>
              <div className="min-w-0">
                <h4 className="text-xl font-bold leading-tight tracking-tight">
                  <Link to={caseUrl(p)} className="hover:text-accent-text">{p.name}</Link>
                </h4>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{t(p.tagline)}</p>
                <ExtLinks p={p} className="mt-1" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Explorador: eliges una tecnología y aparecen los proyectos donde se puede comprobar.
// En el celular el resultado se abre debajo del grupo tocado; en PC va fijo en la columna derecha.
function Skills() {
  const { t } = usePrefs();
  const all = skills.flatMap((g) => g.items);
  const [active, setActive] = useState(null);
  const refs = active ? all.find(([name]) => name === active)[1] : [];
  // Al abrir el resultado en otro grupo, el botón tocado no se mueve de debajo del dedo.
  const anchor = useRef(null);
  useLayoutEffect(() => {
    if (!anchor.current) return;
    const { el, top } = anchor.current;
    anchor.current = null;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: "instant" });
  }, [active]);
  const pick = (name, e) => {
    anchor.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
    setActive((a) => (a === name ? null : name));
  };

  return (
    <section id="habilidades" className="border-y border-line bg-surface">
      <div className="wrap py-16 sm:py-24 lg:py-32">
        <SectionHead title={t({ es: "Habilidades, con pruebas", en: "Skills, with receipts" })}
          kicker={t({
            es: `${all.length} tecnologías. Elige una y mira en qué proyectos la usé.`,
            en: `${all.length} technologies. Pick one and see which projects use it.`,
          })} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <div className="space-y-7 sm:space-y-9">
            {skills.map((g) => (
              <div key={g.group.es}>
                <h3 className="mb-3 text-[0.95rem] font-bold">{t(g.group)}</h3>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t(g.group)}>
                  {g.items.map(([name]) => {
                    const on = name === active;
                    return (
                      <button key={name} type="button" onClick={(e) => pick(name, e)} aria-pressed={on}
                        className={`min-h-11 rounded-full px-4 text-[0.95rem] font-semibold transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.97] ${on ? "bg-ink text-paper" : "bg-paper text-ink ring-1 ring-line hover:ring-ink"}`}>
                        {name}
                      </button>
                    );
                  })}
                </div>
                {g.items.some(([name]) => name === active) && (
                  <div className="mt-3 rounded-2xl bg-paper p-3 ring-1 ring-line lg:hidden">
                    <SkillMatches active={active} refs={refs} compact />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <SkillMatches active={active} refs={refs} />
          </div>
        </div>
        <div className="mt-10 space-y-2 border-t border-line pt-6 text-[0.95rem] text-ink-soft">
          <p><span className="font-semibold text-ink">{t({ es: "Idiomas", en: "Languages" })}:</span> {t({ es: "español nativo, inglés B2", en: "Spanish (native), English B2" })}</p>
          <p><span className="font-semibold text-ink">{t({ es: "Aprendiendo ahora", en: "Learning now" })}:</span> {t({ es: "testing con Jest y React Testing Library, AWS", en: "testing with Jest and React Testing Library, AWS" })}</p>
        </div>
      </div>
    </section>
  );
}

// compact: panel del celular, solo los proyectos que usan la tecnología.
// Sin compact (PC): todos; los que no la usan quedan en gris (con contraste AA) y dejan de ser enlaces.
function SkillMatches({ active, refs, compact = false }) {
  const { t } = usePrefs();
  const list = compact ? projects.filter((p) => refs.includes(p.slug)) : projects;
  return (
    <>
      <p className={compact ? "mb-2 px-1 text-[0.95rem] text-ink-soft" : "mb-4 min-h-8 text-ink-soft"} aria-live="polite">
        {active ? (
          <>
            <span className={`font-bold text-ink ${compact ? "" : "font-cond text-[1.75rem] leading-none"}`}>{active}</span>
            <span className="ml-2">{t({ es: `en ${refs.length} de ${projects.length} proyectos`, en: `in ${refs.length} of ${projects.length} projects` })}</span>
          </>
        ) : t({ es: `Los ${projects.length} proyectos. Elige una tecnología para ver dónde la usé.`, en: `All ${projects.length} projects. Pick a technology to see where I used it.` })}
      </p>
      <ul className={`grid grid-cols-1 ${compact ? "gap-1" : "gap-2"}`}>
        {list.map((p) => {
          const on = !active || refs.includes(p.slug);
          const body = (
            <>
              {p.thumb ?? p.image ? (
                <img {...pic(p.thumb ?? p.image, "80px")} alt="" loading="lazy" className={`shrink-0 rounded-lg object-cover object-top ring-1 ring-line transition-opacity duration-300 ${compact ? "h-10 w-16" : "h-12 w-20"} ${on ? "" : "opacity-35 grayscale"}`} />
              ) : (
                <span className={`grid shrink-0 place-items-center rounded-lg ring-1 ring-line ${compact ? "h-10 w-16" : "h-12 w-20"}`}><Graph className="size-6 text-accent-text" aria-hidden /></span>
              )}
              <span className="min-w-0 flex-1">
                <span className={`block font-semibold ${on ? "" : "text-ink-faint"}`}>{p.name}</span>
                <span className={`block truncate text-sm ${on ? "text-ink-soft" : "text-ink-faint"}`}>{t(p.kind)}</span>
              </span>
            </>
          );
          const row = `flex items-center rounded-xl ${compact ? "min-h-12 gap-3 p-1.5 pr-2" : "gap-4 p-2 pr-4"}`;
          return (
            <li key={p.slug}>
              {on ? (
                <Link to={`/proyectos/${p.slug}`} className={`group ${row} transition-[background-color,box-shadow] duration-200 hover:bg-paper ${compact ? "" : "bg-paper/60 ring-1 ring-line hover:ring-ink"}`}>
                  {body} <Arrow className="text-ink-soft" />
                </Link>
              ) : (
                <div className={row}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

// Sobre mí y la trayectoria en una sola sección: quién es, cómo trabaja y por dónde ha pasado.
function About() {
  const { t } = usePrefs();
  return (
    <section id="sobre-mi" className="wrap py-16 sm:py-24 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <figure className="lg:sticky lg:top-24 lg:self-start">
          <img {...pic("/manuel.jpg", "(min-width: 1024px) 384px, 240px")} alt="" loading="lazy" decoding="async"
            className="aspect-[4/5] w-full max-w-[15rem] rounded-2xl object-cover object-[50%_25%] sm:max-w-xs lg:max-w-sm" />
          <figcaption className="mt-4 text-[0.95rem] text-ink-soft">{t(me.offscreen)}</figcaption>
        </figure>
        <div>
          <SectionHead title={t({ es: "Aprendo construyendo y enseñando", en: "I learn by building and teaching" })} className="sm:mb-8" />
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            {t(me.about).map((para) => <p key={para} className="max-w-[60ch] text-pretty">{para}</p>)}
          </div>
          <dl className="mt-12 grid gap-8 border-t border-line pt-8 lg:grid-cols-3 lg:gap-8">
            {principles.map((p) => (
              <div key={p.title.es}>
                <dt className="text-lg font-bold leading-snug tracking-tight">{t(p.title)}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{t(p.body)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Journey />
    </section>
  );
}

// Trayectoria como cable vertical con sus estaciones. Al bajar, el cable se pinta hasta la mitad de la
// pantalla, la cabina se desliza con él y cada estación que alcanza se enciende con un pulso.
function Journey() {
  const { t } = usePrefs();
  const [showCerts, setShowCerts] = useState(false);
  const reduce = useReducedMotion();
  const list = useRef(null);
  const cable = useRef(null);
  const { scrollYProgress } = useScroll({ target: cable, offset: ["start center", "end center"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const progress = reduce ? scrollYProgress : smooth;
  const y = useTransform(progress, (v) => `${v * 100}%`);
  // Dónde cae el centro de cada estación sobre el cable (0 a 1); se vuelve a medir si cambia el alto.
  const [marks, setMarks] = useState([]);
  const [reached, setReached] = useState(0);
  useLayoutEffect(() => {
    const ol = list.current, c = cable.current;
    const measure = () => setMarks([...ol.querySelectorAll(":scope > li")].map((li) => (li.offsetTop + 13 - c.offsetTop) / c.offsetHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ol);
    return () => ro.disconnect();
  }, []);
  const count = (v) => marks.filter((at) => v >= at).length;
  useMotionValueEvent(progress, "change", (v) => setReached(count(v)));
  useEffect(() => setReached(count(progress.get())), [marks]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div id="trayectoria" className="mt-20 sm:mt-28">
      <h3 className="font-cond text-[clamp(2.4rem,8vw,4rem)] leading-[0.9]">{t({ es: "Trayectoria", en: "Journey" })}</h3>
      <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{t({ es: "De la estación más reciente a la primera.", en: "From the latest station back to the first." })}</p>

      <ol ref={list} className="relative mt-10 sm:ml-[9.5rem]">
        <span ref={cable} aria-hidden className="absolute left-[6.25px] top-2 bottom-2 w-[1.5px] bg-ink/85">
          <m.span className="absolute inset-y-0 -left-[0.75px] w-[3px] origin-top rounded-full bg-trail shadow-[0_0_10px_var(--trail)] [transform:scaleY(0)]" style={{ scaleY: progress }} />
          <m.span className="absolute inset-0 z-10" style={{ y }}>
            <Cabin grip={false} tone="var(--trail)" className="absolute -left-[9.25px] -top-[14.5px] drop-shadow-[0_0_6px_var(--trail)]" />
          </m.span>
        </span>
        {timeline.map((e, i) => (
          <li key={i} className="relative pb-10 pl-10 last:pb-0">
            <span className="absolute left-0 top-1.5">
              <Station on={e.highlight} lit={i < reached} />
              {i === reached - 1 && (
                <m.span aria-hidden className="absolute inset-0 rounded-full border-2 border-trail"
                  initial={{ scale: 1, opacity: 0.9 }} animate={{ scale: 2.8, opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} />
              )}
            </span>
            <p className="font-data text-sm text-ink-soft sm:absolute sm:-left-[9.5rem] sm:top-1 sm:w-28 sm:text-right">{t(e.when)}</p>
            <h4 className="mt-1 text-xl font-bold leading-snug tracking-tight sm:mt-0">{t(e.title)}</h4>
            <p className="text-[0.95rem] font-semibold text-ink-soft">{t(e.org)}</p>
            <p className="mt-2 max-w-[62ch] leading-relaxed text-ink-soft">{t(e.body)}</p>
            {e.link?.startsWith("http") ? (
              <a href={safeUrl(e.link)} {...ext} className="group mt-1 inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-semibold text-accent-text">
                {t({ es: "Verificar certificado", en: "Verify certificate" })} <Arrow up />
              </a>
            ) : e.link && (
              <Link to={e.link} className="group mt-1 inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-semibold text-accent-text">
                {t({ es: "Ver el caso", en: "See the case" })} <Arrow />
              </Link>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-16 border-t border-line pt-8 sm:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h4 className="text-2xl font-bold tracking-tight">{t({ es: "Certificaciones", en: "Certifications" })}</h4>
            <p className="mt-1 text-[0.95rem] text-ink-soft">{t({ es: "Las que tienen enlace se pueden verificar con un clic.", en: "Linked ones can be verified in one click." })}</p>
          </div>
          <button type="button" onClick={() => setShowCerts((s) => !s)} aria-expanded={showCerts} aria-controls="certs"
            className="min-h-11 rounded-full px-4 text-[0.95rem] font-semibold ring-[1.5px] ring-inset ring-line transition-[box-shadow,transform] hover:ring-ink active:scale-[0.97]">
            {showCerts ? t({ es: "Ver menos", en: "Show less" }) : t({ es: `Ver las ${certs.length}`, en: `Show all ${certs.length}` })}
          </button>
        </div>
        <ul id="certs" className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {(showCerts ? certs : certs.slice(0, 4)).map((c) => (
            <li key={c.name} className="flex items-start justify-between gap-4 border-t border-line py-4">
              <div>
                <p className="font-semibold leading-snug">{c.name}</p>
                <p className="mt-0.5 text-sm text-ink-soft">{c.by}{c.year && `, ${c.year}`}</p>
              </div>
              {safeUrl(c.url) && (
                <a href={safeUrl(c.url)} {...ext} className="group -my-2 inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-accent-text">
                  {t({ es: "Verificar", en: "Verify" })} <Arrow up />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Cierre: la última estación. Las mismas filas de la hoja de contacto, y el CV al lado.
function Contact() {
  const { t } = usePrefs();
  const open = useSheet();
  return (
    <section id="contacto" className="border-t border-line bg-surface">
      <div className="wrap py-16 sm:py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <h2 className="font-cond text-[clamp(2.8rem,11vw,6rem)] leading-[0.88] text-balance">
              {t({ es: "¿Tienes un equipo donde pueda aportar?", en: "Got a team where I can contribute?" })}
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft text-pretty">
              {t({
                es: "Busco una práctica o un primer rol junior como desarrollador web. Hablo español e inglés, y me encantaría empezar con una prueba técnica.",
                en: "I'm looking for an internship or a first junior web developer role. I speak Spanish and English, and I'd love to start with a technical test.",
              })}
            </p>
          </div>
          <div>
            <ContactList />
            <Button variant="ghost" onClick={() => open("cv")} aria-haspopup="dialog" className="mt-2 w-full">
              <FilePdf className="size-5" aria-hidden /> {t({ es: "Descargar CV", en: "Download CV" })}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
