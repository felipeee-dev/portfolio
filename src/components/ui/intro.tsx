"use client";

// Animação de entrada: roda em todo carregamento (primeira visita ou F5).
// 1. volta ao topo e limpa a URL (#âncora e ?parâmetros);
// 2. a frase passa pelo efeito Focus, palavra por palavra, uma vez;
// 3. o logo FS surge desenhado;
// 4. a página "despenca" até o hero, com desfoque de movimento.
// Com "reduzir movimento" ou sem JavaScript, a intro não aparece.

import { useCallback, useEffect, useRef, useState } from "react";
import { Focus } from "./fancy-focus";

type Phase = "quote" | "logo" | "exit" | "done";

type Quote = { quote: string; author: string };
const LAST_KEY = "intro:last-quote";

// Sorteia uma frase diferente da última exibida neste navegador.
function pickQuote(quotes: Quote[]): number {
  let last = -1;
  try {
    last = Number(localStorage.getItem(LAST_KEY) ?? -1);
  } catch {}
  let i = Math.floor(Math.random() * quotes.length);
  if (quotes.length > 1 && i === last) i = (i + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length;
  try {
    localStorage.setItem(LAST_KEY, String(i));
  } catch {}
  return i;
}

// Frases curtas ("Pense!") ficam na tela pelo menos este tempo.
const MIN_QUOTE_MS = 1400;

export function Intro({ quotes, skip }: { quotes: Quote[]; skip: string }) {
  const [phase, setPhase] = useState<Phase>("quote");
  const [index, setIndex] = useState<number | null>(null);
  const startedAt = useRef(0);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase("exit");
    const root = document.documentElement;
    root.classList.add("intro-falling");
    window.dispatchEvent(new Event("intro:exit"));
    window.setTimeout(() => setPhase("done"), 900);
    window.setTimeout(() => root.classList.remove("intro-falling"), 1400);
  }, []);

  // Passo 1: topo da página, URL limpa e rolagem travada durante a intro.
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.dispatchEvent(new Event("intro:exit"));
      setPhase("done");
      return;
    }
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash || location.search) history.replaceState(null, "", location.pathname);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    root.classList.add("intro-lock");
    setIndex(pickQuote(quotes));
    startedAt.current = performance.now();
    return () => {
      root.classList.remove("intro-lock");
      timers.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      document.documentElement.classList.remove("intro-lock");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [phase]);

  const onQuoteDone = useCallback(() => {
    const wait = Math.max(0, MIN_QUOTE_MS - (performance.now() - startedAt.current));
    later(() => {
      setPhase("logo");
      later(finish, 1400);
    }, wait);
  }, [finish]);

  if (phase === "done") return null;
  const current = index === null ? null : quotes[index];

  return (
    <div className="intro" data-phase={phase} role="presentation">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      {current && (
      <div className="intro-quote" aria-label={`${current.quote} - ${current.author}`}>
        <Focus
          key={index}
          sentence={current.quote}
          loop={false}
          onComplete={onQuoteDone}
          blurAmount={6}
          borderColor="#ffffff"
          animationDuration={0.18}
          pauseBetweenAnimations={0.15}
          className="intro-focus px-6 text-[2rem] font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        />
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.35em] text-muted sm:text-sm">— {current.author}</p>
      </div>
      )}

      <div className="intro-logo" aria-hidden>
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28">
          <rect className="intro-logo-box" x="4" y="4" width="112" height="112" rx="22" pathLength="1" />
          <text className="intro-logo-text" x="60" y="61" textAnchor="middle" dominantBaseline="middle">
            FS
          </text>
        </svg>
        <p className="intro-logo-name mt-5 text-sm font-medium tracking-tight text-zinc-300">Felipe Silva</p>
      </div>

      <button type="button" onClick={finish} className="intro-skip">
        {skip}
      </button>
    </div>
  );
}
