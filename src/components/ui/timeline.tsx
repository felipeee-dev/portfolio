"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Step = { title: string; description: string };

/**
 * Linha do tempo horizontal com rolagem livre: a página rola normalmente e a
 * pessoa desliza a faixa para o lado quando quiser (toque, trackpad, Shift +
 * roda ou as setas). O passo mais perto do centro fica em destaque e a linha
 * acende até ele.
 */
export function HorizontalTimeline({ header, steps, finale, labels }: { header: ReactNode; steps: Step[]; finale: Step; labels: { prev: string; next: string } }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    let frame = 0;
    const cards = Array.from(tr.querySelectorAll<HTMLElement>("[data-step]"));

    const update = () => {
      frame = 0;
      const vr = vp.getBoundingClientRect();
      const mid = vr.left + vr.width / 2;
      const max = vp.scrollWidth - vp.clientWidth;
      // no começo da faixa o primeiro passo fica em foco; no fim, o último
      let best = 0;
      if (max > 0 && vp.scrollLeft >= max - 2) best = cards.length - 1;
      else if (vp.scrollLeft > 2) {
        let bestD = Infinity;
        cards.forEach((c, i) => {
          const r = c.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
      }
      cards.forEach((c, i) => {
        c.classList.toggle("is-current", i === best);
        c.classList.toggle("is-past", i < best);
      });
      const dot = cards[best]?.querySelector(".timeline-dot") as HTMLElement | null;
      if (fill.current && dot) {
        const x = dot.offsetLeft + dot.offsetWidth / 2 + (cards[best].offsetLeft);
        fill.current.style.transform = `scaleX(${Math.min(1, x / tr.scrollWidth)})`;
      }
      if (prev.current) prev.current.disabled = vp.scrollLeft <= 2;
      if (next.current) next.current.disabled = vp.scrollLeft >= max - 2;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const ro = new ResizeObserver(onScroll);
    ro.observe(vp);
    vp.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      vp.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const vp = viewport.current;
    const card = track.current?.querySelector<HTMLElement>("[data-step]");
    if (!vp || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    vp.scrollBy({ left: dir * (card.offsetWidth + 32), behavior: reduced ? "auto" : "smooth" });
  };

  const all = [...steps, finale];
  const arrow = "grid h-10 w-10 place-items-center rounded-full border border-line text-zinc-300 transition-colors hover:text-white disabled:opacity-30";

  return (
    <div className="timeline-outer relative pt-24 sm:pt-32">
      <div aria-hidden className="timeline-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-5 sm:px-8">
        <div className="min-w-0">{header}</div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button ref={prev} type="button" aria-label={labels.prev} onClick={() => go(-1)} className={arrow}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button ref={next} type="button" aria-label={labels.next} onClick={() => go(1)} className={arrow}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>

      <div ref={viewport} className="timeline-viewport relative mt-4 w-full overflow-x-auto pb-6 pt-6 sm:mt-8">
        <ol ref={track} className="timeline-track relative flex w-max gap-5 px-[max(1.25rem,calc((100vw_-_72rem)/2_+_2rem))] sm:gap-8">
          {/* trilho, que acompanha a faixa */}
          <li aria-hidden className="pointer-events-none absolute inset-x-0 top-[23px] h-px list-none bg-white/10">
            <div ref={fill} className="timeline-fill h-full origin-left bg-gradient-to-r from-zinc-500 via-zinc-200 to-white" />
          </li>
          {all.map((s, i) => {
            const last = i === all.length - 1;
            return (
              <li key={s.title} data-step className={`timeline-step relative w-[76vw] max-w-[320px] shrink-0 snap-center sm:w-[300px] ${last ? "is-finale" : ""}`}>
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
  );
}
