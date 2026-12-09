import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import { me } from "../content";
import { usePrefs } from "../prefs";

export { ext, openExternal, safeUrl } from "../links";

// Antes cada bloque aparecía con la misma animación al hacer scroll. Ahora el contenido está ahí desde el principio.
export function Reveal({ children, className = "", as: As = "div" }) {
  return <As className={className}>{children}</As>;
}

// Titular de sección: el mensaje, sin etiquetas encima.
export function SectionHead({ title, kicker, className = "" }) {
  return (
    <div className={`mb-10 max-w-3xl sm:mb-14 ${className}`}>
      <h2 className="font-cond text-[clamp(2.6rem,9vw,5.25rem)] leading-[0.9] text-balance">{title}</h2>
      {kicker && <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-soft text-pretty">{kicker}</p>}
    </div>
  );
}

export function Chip({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.8rem] text-ink-soft ring-1 ring-line ${className}`}>
      {children}
    </span>
  );
}

const btn = {
  primary: "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
  accent: "bg-accent text-accent-ink hover:bg-ink hover:text-paper",
  ghost: "text-ink ring-[1.5px] ring-inset ring-line hover:ring-ink",
};

// Un solo botón: píldora de 48 px, cambia de color al pasar y se hunde al tocar.
export function Button({ to, href, variant = "primary", children, className = "", ...rest }) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[0.95rem] font-semibold transition-[color,background-color,box-shadow,transform] duration-200 active:scale-[0.97] ${btn[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}

export function Arrow({ className = "", up = false }) {
  const Icon = up ? ArrowUpRight : ArrowRight;
  return (
    <Icon weight="bold" aria-hidden
      className={`size-4 shrink-0 transition-transform duration-300 ${up ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-1"} ${className}`} />
  );
}

export function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(typeof value === "number" ? 0 : value);
  useEffect(() => {
    if (!inView || typeof value !== "number") return;
    const from = value > 1000 ? value - 20 : 0;
    const c = animate(from, value, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref} className="tabular-nums">{n}</span>;
}

export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${me.email}`;
    }
  };
  return [copied, copy];
}

export function CopyEmail({ className = "" }) {
  const { t } = usePrefs();
  const [copied, copy] = useCopyEmail();
  const Icon = copied ? Check : Copy;
  return (
    <button onClick={copy} className={`group inline-flex min-h-11 items-center gap-2 font-data text-sm transition-colors ${className}`}>
      <span className="underline decoration-current/30 underline-offset-4 group-hover:decoration-current">{me.email}</span>
      <Icon className="size-4 opacity-70" aria-hidden />
      <span className="sr-only" aria-live="polite">{copied ? t({ es: "Correo copiado", en: "Email copied" }) : ""}</span>
    </button>
  );
}

// Captura real de un proyecto, sin marco de navegador falso.
// focus ("x% y%"): en el celular se acerca a ese punto, para que el detalle se lea a 360 px.
// contain: la pantalla entera, sin recortar (galería del caso).
export function Shot({ src, alt = "", focus, ratio = "aspect-[16/10]", contain = false, hover = false, className = "" }) {
  const fit = contain ? "object-contain" : "object-cover object-top";
  const zoom = focus ? "scale-[1.65] lg:scale-100" : "";
  const lift = hover ? "transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:group-hover:scale-[1.025]" : "";
  return (
    <div className={`overflow-hidden rounded-xl bg-surface ring-1 ring-line ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" style={focus ? { objectPosition: focus, transformOrigin: focus } : undefined}
        className={`block w-full ${ratio} ${fit} ${zoom} ${lift}`} />
    </div>
  );
}

/* ——— El elemento firma: un tramo de cable con dos estaciones y la cabina colgando. ——— */

// Pendiente del cable en el logo: de (3,25) a (29,9).
export function Mark({ className = "size-8" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M3 25 29 9" stroke="currentColor" strokeWidth="2" />
      <path d="M16 17v3.2" stroke="currentColor" strokeWidth="1.8" />
      <rect x="11" y="20" width="10" height="7.5" rx="2" fill="var(--accent)" />
      <circle cx="4.5" cy="24" r="3" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="27.5" cy="10" r="3" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

// La cabina sola, colgando de su brazo. El punto de enganche queda arriba al centro.
export function Cabin({ className = "", title }) {
  return (
    <svg viewBox="0 0 20 22" className={`h-[22px] w-5 ${className}`} aria-hidden={!title} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <path d="M10 0v8" stroke="var(--ink)" strokeWidth="2" />
      <rect x="1" y="8" width="18" height="13" rx="3.5" fill="var(--accent)" />
      <rect x="4.5" y="11" width="11" height="4" rx="1" fill="var(--paper)" opacity="0.85" />
    </svg>
  );
}

// Estación: anillo sobre el cable.
export function Station({ className = "", on = false }) {
  return <span aria-hidden className={`block size-3.5 shrink-0 rounded-full border-[3px] border-ink ${on ? "bg-accent" : "bg-paper"} ${className}`} />;
}

// Separador: una estación y el cable que sigue hasta el borde. Opcionalmente un dato al final.
export function CableRule({ label, className = "" }) {
  return (
    <div className={`flex items-center ${className}`}>
      <Station />
      <span aria-hidden className="h-[1.5px] flex-1 bg-ink/80" />
      {label && <span className="pl-3 font-data text-xs text-ink-faint">{label}</span>}
    </div>
  );
}
