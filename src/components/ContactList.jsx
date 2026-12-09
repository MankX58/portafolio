import { Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { me } from "../content";
import { usePrefs } from "../prefs";
import { Arrow, ext, safeUrl, useCopyEmail } from "./ui";

// Las tres formas de escribirme, en filas grandes para el pulgar. La usan la hoja de contacto y la sección final.
export default function ContactList({ className = "" }) {
  const { t } = usePrefs();
  const [copied, copy] = useCopyEmail();
  const row = "group flex min-h-16 flex-1 items-center gap-4 rounded-2xl px-4 py-3 ring-1 ring-line transition-[box-shadow,transform] duration-200 hover:ring-ink active:scale-[0.99]";
  const CopyIcon = copied ? Check : Copy;
  return (
    <ul className={`grid gap-2 ${className}`}>
      <li className="flex gap-2">
        <a href={`mailto:${me.email}`} className={`${row} min-w-0`}>
          <EnvelopeSimple className="size-6 shrink-0" aria-hidden />
          <span className="min-w-0">
            <span className="block font-semibold">{t({ es: "Correo", en: "Email" })}</span>
            <span className="block truncate font-data text-sm text-ink-soft">{me.email}</span>
          </span>
        </a>
        <button type="button" onClick={copy} className={`${row} flex-none justify-center px-0 w-16`}
          aria-label={t({ es: "Copiar correo", en: "Copy email" })}>
          <CopyIcon className="size-5" aria-hidden />
          <span className="sr-only" aria-live="polite">{copied ? t({ es: "Correo copiado", en: "Email copied" }) : ""}</span>
        </button>
      </li>
      <li className="flex">
        <a href={safeUrl(me.linkedin)} {...ext} className={row}>
          <LinkedinLogo className="size-6 shrink-0" aria-hidden />
          <span className="flex-1">
            <span className="block font-semibold">LinkedIn</span>
            <span className="block text-sm text-ink-soft">{me.name}</span>
          </span>
          <Arrow up />
        </a>
      </li>
      <li className="flex">
        <a href={safeUrl(me.github)} {...ext} className={row}>
          <GithubLogo className="size-6 shrink-0" aria-hidden />
          <span className="flex-1">
            <span className="block font-semibold">GitHub</span>
            <span className="block font-data text-sm text-ink-soft">MankX58</span>
          </span>
          <Arrow up />
        </a>
      </li>
    </ul>
  );
}
