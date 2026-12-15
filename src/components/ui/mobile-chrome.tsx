"use client";

import { ThemeToggle } from "./theme-toggle";
// Comportamento do topo e da barra inferior conforme a direção da rolagem.
// Desktop: o header fica sempre fixo. Celular: ao descer, o header sai e
// entra a barra inferior de vidro; ao subir, o header volta e a barra sai.
// A direção fica em <html data-scroll="top|up|down">; o CSS faz o resto.

import { useEffect, useRef, useState } from "react";
import { type Locale, localeMeta, locales, profile } from "@/content/site";
import { Flag } from "./flags";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "../icons";

export function ScrollDirection() {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - last;
      if (y < 80) root.dataset.scroll = "top";
      else if (dy > 6) root.dataset.scroll = "down";
      else if (dy < -6) root.dataset.scroll = "up";
      else return;
      last = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    root.dataset.scroll = "top";
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

function LanguageDropdown({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // fecha também quando a barra some (rolagem para cima)
    const onScroll = () => document.documentElement.dataset.scroll !== "down" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] pl-2.5 pr-3 text-xs font-medium transition-colors active:bg-white/10"
      >
        <Flag locale={locale} className="h-3.5 w-[21px]" />
        <span className="font-mono">{localeMeta[locale].label}</span>
        <svg viewBox="0 0 12 12" className={`h-3 w-3 text-zinc-400 transition-transform duration-300 ${open ? "" : "rotate-180"}`} aria-hidden>
          <path d="M3 7.5 6 4.5l3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        role="menu"
        className={`menu-panel absolute bottom-full right-0 mb-3 w-56 origin-bottom-right rounded-2xl p-1.5 transition-all duration-300 ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0"
        }`}
      >
        <p className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{label}</p>
        {locales.map((l, i) => {
          const current = l === locale;
          return (
            <a
              key={l}
              role="menuitem"
              href={localeMeta[l].path}
              hrefLang={localeMeta[l].htmlLang}
              aria-current={current ? "page" : undefined}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              } ${current ? "bg-white/10 text-white" : "text-zinc-300 active:bg-white/5"}`}
            >
              <Flag locale={l} className="h-4 w-6 shrink-0" />
              <span className="flex-1">{localeMeta[l].name}</span>
              <span className="font-mono text-[10px] text-zinc-500">{localeMeta[l].label}</span>
              {current && (
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-accent" aria-hidden>
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}

/** Barra inferior de vidro líquido (só celular): redes sociais + idioma. */
export function MobileBottomBar({ locale, languageLabel, themeLabels }: { locale: Locale; languageLabel: string; themeLabels: { light: string; dark: string } }) {
  const social = [
    { href: `https://wa.me/${profile.whatsapp}`, label: "WhatsApp", icon: <WhatsAppIcon className="h-[18px] w-[18px]" /> },
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="h-4 w-4" /> },
    { href: `mailto:${profile.email}`, label: "E-mail", icon: <MailIcon className="h-[18px] w-[18px]" /> },
  ];
  return (
    <div className="bottom-bar isolate fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
      <nav className="relative mx-auto flex max-w-sm items-center justify-between rounded-full p-1.5 pl-2">
        {/* o vidro fica numa camada irmã, para o menu de idiomas não herdar o backdrop-filter */}
        <span aria-hidden className="glass-panel pointer-events-none absolute inset-0 -z-10 rounded-full" />
        <div className="flex items-center gap-1">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid h-11 w-11 place-items-center rounded-full text-zinc-200 transition-colors active:bg-white/10"
            >
              {s.icon}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle labels={themeLabels} className="h-11 w-11 text-zinc-200 active:bg-white/10" />
          <LanguageDropdown locale={locale} label={languageLabel} />
        </div>
      </nav>
    </div>
  );
}
