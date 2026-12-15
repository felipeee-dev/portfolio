"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./use-reduced-motion";

/**
 * Efeitos globais da página:
 * - revela elementos com [data-reveal] ao entrarem na tela;
 * - faz o brilho dos cards (.card) seguir o cursor.
 * Sem JavaScript, ou com "reduzir movimento", tudo aparece normalmente.
 */
export function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    root.classList.add("motion-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    // Pausa as animações contínuas (CSS) das seções que estão fora da tela.
    const vis = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("offscreen", !e.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    document.querySelectorAll("main > section, footer").forEach((el) => vis.observe(el));

    let pending: PointerEvent | null = null;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const e = pending;
      const card = (e?.target as HTMLElement | null)?.closest<HTMLElement>(".card");
      if (!e || !card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      pending = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove);

    return () => {
      io.disconnect();
      vis.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      root.classList.remove("motion-ready");
    };
  }, []);
  return null;
}

/** Conta de 0 até o número do valor quando entra na tela. Mantém o texto ao redor ("20 mil+", "4 anos"). */
export function CountUp({ value }: { value: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const match = value.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!match || reduced || !ref.current) return;
    const [, pre, num, post] = match;
    const target = Number(num.replace(/[.,](?=\d{3}\b)/g, "").replace(",", "."));
    const sep = num.match(/[.,](?=\d{3}\b)/)?.[0];
    const fmt = (n: number) => {
      const s = String(Math.round(n));
      return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s;
    };
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(`${pre}${fmt(target * eased)}${post}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduced]);

  return <span ref={ref}>{shown}</span>;
}
