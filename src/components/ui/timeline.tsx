"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Step = { title: string; description: string };

/**
 * Linha do tempo horizontal com parallax: a seção fica presa na tela e,
 * conforme a página desce, a trilha de passos desliza para o lado. A grade
 * do fundo anda mais devagar (profundidade) e a linha vai se acendendo.
 * Com "reduzir movimento", vira uma faixa com rolagem horizontal comum.
 */
export function HorizontalTimeline({ header, steps, finale }: { header: ReactNode; steps: Step[]; finale: Step }) {
  const outer = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const vp = viewport.current;
    const tr = track.current;
    if (!o || !vp || !tr) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      o.dataset.static = "true";
      return;
    }

    let distance = 0;
    let frame = 0;
    const cards = Array.from(tr.querySelectorAll<HTMLElement>("[data-step]"));

    const measure = () => {
      distance = Math.max(0, tr.scrollWidth - vp.clientWidth);
      o.style.height = `calc(100svh + ${distance}px)`;
      update();
    };

    const update = () => {
      frame = 0;
      const rect = o.getBoundingClientRect();
      const p = distance ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      tr.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      if (grid.current) grid.current.style.transform = `translate3d(${-p * distance * 0.35}px, 0, 0)`;
      // passo em foco: o mais perto do centro da tela
      const mid = window.innerWidth / 2;
      let best = 0;
      let bestD = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      cards.forEach((c, i) => c.classList.toggle("is-current", i === best));
      cards.forEach((c, i) => c.classList.toggle("is-past", i < best));
      // a linha acende até o ponto do passo em foco
      const dot = cards[best]?.querySelector(".timeline-dot")?.getBoundingClientRect();
      if (fill.current && dot) {
        const vr = vp.getBoundingClientRect();
        fill.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (dot.left + dot.width / 2 - vr.left) / vr.width))})`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    ro.observe(tr);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const all = [...steps, finale];

  return (
    <div ref={outer} className="timeline-outer relative">
      <div className="timeline-sticky sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-28">
        <div ref={grid} aria-hidden className="timeline-grid pointer-events-none absolute inset-y-0 left-0 w-[300%]" />
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{header}</div>

        <div ref={viewport} className="timeline-viewport relative mt-10 w-full sm:mt-14">
          {/* trilho */}
          <div aria-hidden className="absolute inset-x-0 top-[23px] h-px bg-white/10">
            <div ref={fill} className="timeline-fill h-full origin-left bg-gradient-to-r from-zinc-500 via-zinc-200 to-white" />
          </div>
          <ol ref={track} className="timeline-track relative flex w-max gap-5 px-[max(1.25rem,calc((100vw_-_72rem)/2_+_2rem))] sm:gap-8">
            {all.map((s, i) => {
              const last = i === all.length - 1;
              return (
                <li key={s.title} data-step className={`timeline-step w-[76vw] max-w-[320px] shrink-0 sm:w-[300px] ${last ? "is-finale" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className="timeline-dot relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 bg-[var(--s0)] font-mono text-xs text-zinc-400">
                      {last ? "★" : String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" aria-hidden />
                  </div>
                  <div className="timeline-card card mt-5 rounded-2xl p-6">
                    <h3 className="text-lg font-medium tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
