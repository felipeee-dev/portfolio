"use client";

// Efeitos de rolagem "cinematográficos": barra de progresso,
// parallax do hero, texto que acende com a rolagem, cards de habilidades que
// se empilham e o brilho fluido do formulário. Todos respeitam
// prefers-reduced-motion: nesse caso, o conteúdo aparece parado e completo.
// Desempenho: a rolagem é a nativa do navegador (1:1, sem suavização) e os
// efeitos só mexem em transform e opacity, que a GPU compõe sem repintar.

import { useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "./use-reduced-motion";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Executa `fn` a cada frame de rolagem (e no resize), só quando necessário. */
function useScrollFrame(fn: () => void, enabled: boolean) {
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      fnRef.current();
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [enabled]);
}

/* --------------------------- Barra de progresso --------------------------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }, true);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-zinc-600 via-zinc-300 to-white"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

/* ------------------------------ Parallax hero ----------------------------- */
/** Conforme a página rola, o conteúdo sobe mais devagar, encolhe e desfoca. */
export function ParallaxOut({ children, strength = 1, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const p = clamp(window.scrollY / (window.innerHeight * 0.9));
    el.style.transform = `translate3d(0, ${p * 120 * strength}px, 0) scale(${1 - p * 0.08 * strength})`;
    el.style.opacity = String(1 - p * 0.9);
  }, !reduced);
  return (
    <div key={String(reduced)} ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/* ------------------------- Texto que acende no scroll ---------------------- */
export function ScrollLitText({ eyebrow, text }: { eyebrow: string; text: string }) {
  const reduced = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement | null>(null);
  const spansRef = useRef<HTMLSpanElement[] | null>(null);
  const words = text.split(" ");

  useScrollFrame(() => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = clamp(-r.top / (total > 0 ? total : 1));
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const spans = (spansRef.current ??= Array.from(el.querySelectorAll<HTMLSpanElement>("[data-word]")));
    const lit = p * (spans.length + 2);
    spans.forEach((s, i) => {
      const v = Math.round(clamp(lit - i) * 20) / 20;
      const next = String(0.14 + v * 0.86);
      if (s.style.opacity !== next) s.style.opacity = next;
    });
  }, !reduced);

  useEffect(() => {
    if (!reduced || !wrap.current) return;
    wrap.current.querySelectorAll<HTMLElement>("[data-word]").forEach((el) => el.removeAttribute("style"));
  }, [reduced]);

  return (
    <div key={String(reduced)} ref={wrap} className={reduced ? "py-28" : "relative h-[220vh]"}>
      <div className={reduced ? "" : "sticky top-0 flex h-screen items-center"}>
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
          <p className="mt-8 text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {words.map((w, i) => (
              <span key={i} data-word className="inline-block transition-opacity duration-150" style={reduced ? undefined : { opacity: 0.14 }}>
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- Cards de habilidades empilhados -------------------- */
export function StackingCards({ items }: { items: { title: string; description: string }[] }) {
  const reduced = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement | null>(null);
  const n = items.length;

  useScrollFrame(() => {
    const el = wrap.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-stack-card]");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      // quanto o próximo card já cobriu este (0 a 1)
      const a = card.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      const cover = clamp(1 - (b.top - a.top) / a.height);
      const depth = n - 1 - i;
      const inner = card.firstElementChild as HTMLElement | null;
      const shade = inner?.querySelector<HTMLElement>("[data-shade]");
      if (!inner) return;
      inner.style.transform = `scale(${1 - cover * 0.04 * Math.min(depth, 3)})`;
      if (shade) shade.style.opacity = String(cover * 0.5);
    });
  }, !reduced);

  return (
    <div key={String(reduced)} ref={wrap} className="relative [--stack-step:14px] [--stack-top:84px] sm:[--stack-step:22px] sm:[--stack-top:110px]">
      {items.map((s, i) => (
        <div
          key={s.title}
          data-stack-card
          className={reduced ? "mb-4" : "sticky mb-[12vh] last:mb-0 sm:mb-[18vh]"}
          style={reduced ? undefined : { top: `calc(var(--stack-top) + ${i} * var(--stack-step))` }}
        >
          <article className="card relative origin-top overflow-hidden rounded-3xl !bg-[linear-gradient(180deg,var(--s1),var(--s0))] flex min-h-[260px] flex-col justify-end p-7 sm:min-h-[380px] shadow-[0_-20px_60px_rgba(0,0,0,0.6)] will-change-transform sm:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(var(--fg-rgb)/0.06),transparent)]" />
            <div aria-hidden data-shade className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
            <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
                <h3 className="text-gradient mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">{s.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{s.description}</p>
              </div>
              <span aria-hidden className="font-mono text-[96px] font-semibold leading-none text-white/[0.04] sm:text-[160px]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------- Brilho fluido ------------------------------ */
/** Manchas de luz que seguem o cursor com atraso, como um líquido. */
export function FluidHover({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const blobs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const target = { x: 0, y: 0, on: 0 };
    const pos = [
      { x: 0, y: 0, k: 0.12 },
      { x: 0, y: 0, k: 0.06 },
      { x: 0, y: 0, k: 0.035 },
    ];
    let o = 0;
    let raf = 0;
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      raf = 0;
      o += (target.on - o) * 0.08;
      pos.forEach((p, i) => {
        p.x += (target.x - p.x) * p.k;
        p.y += (target.y - p.y) * p.k;
        const b = blobs.current[i];
        if (b) {
          b.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
          b.style.opacity = String(o * (1 - i * 0.2));
        }
      });
      // continua só enquanto o mouse está em cima ou o brilho ainda some
      if (target.on || o > 0.01) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      start();
    };
    const enter = (e: PointerEvent) => {
      move(e);
      pos.forEach((p) => {
        if (o < 0.05) {
          p.x = target.x;
          p.y = target.y;
        }
      });
      target.on = 1;
    };
    const leave = () => {
      target.on = 0;
      start();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  const colors = ["rgb(var(--fg-rgb)/0.35)", "rgb(var(--fg-rgb)/0.30)", "rgb(var(--fg-rgb)/0.22)"];
  const sizes = [220, 320, 420];

  return (
    <div ref={ref} className={`relative isolate overflow-hidden ${className}`}>
      {!reduced &&
        colors.map((c, i) => (
          <div
            key={i}
            ref={(node) => {
              blobs.current[i] = node;
            }}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 -z-10 rounded-full will-change-transform"
            style={{ width: sizes[i] * 1.6, height: sizes[i] * 1.6, background: `radial-gradient(closest-side, ${c}, transparent)`, opacity: 0 }}
          />
        ))}
      {children}
    </div>
  );
}
