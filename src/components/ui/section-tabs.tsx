"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { sectionIds } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Barra de abas fixa logo abaixo do header. Mostra a seção atual como um
 * carrossel: a aba ativa fica centralizada, branca e ampliada; as demais
 * ficam apagadas e somem nas bordas por uma máscara com efeito inset.
 * Dá para clicar numa aba, usar as setas, arrastar/deslizar ou usar a
 * roda do mouse na barra para navegar entre as seções.
 */
export function SectionTabs({ labels }: { labels: string[] }) {
  const [active, setActive] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useRef(0); // deslocamento que centraliza a aba ativa
  const drag = useRef({ x: 0, offset: 0, moved: false, down: false, id: 0 });
  const offset = useRef(0); // deslocamento extra ao arrastar
  const resetTimer = useRef<number>(0);
  const lockUntil = useRef(0); // trava a detecção durante o scroll do clique

  const apply = useCallback((animate: boolean) => {
    const tr = track.current;
    if (!tr) return;
    tr.style.transition = animate ? "" : "none";
    tr.style.transform = `translate3d(${base.current + offset.current}px, 0, 0)`;
  }, []);

  const clampOffset = useCallback((value: number) => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return value;
    const half = vp.clientWidth / 2;
    const min = half - tr.scrollWidth - base.current;
    const max = half - base.current;
    return Math.max(min, Math.min(max, value));
  }, []);

  const scheduleReset = useCallback(() => {
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      offset.current = 0;
      apply(true);
    }, 2600);
  }, [apply]);

  // Detecta a seção atual pela posição de rolagem.
  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const line = 108 + window.innerHeight * 0.3;
      let current = 0;
      sections.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections.length - 1;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Centraliza a aba ativa.
  useLayoutEffect(() => {
    const center = () => {
      const vp = viewport.current;
      const item = items.current[active];
      if (!vp || !item) return;
      base.current = vp.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
      if (!drag.current.down) offset.current = 0;
      apply(true);
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, [active, apply]);

  const go = (i: number) => {
    const target = Math.max(0, Math.min(sectionIds.length - 1, i));
    const el = document.getElementById(sectionIds[target]);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(resetTimer.current);
    offset.current = 0;
    lockUntil.current = performance.now() + (reduce ? 0 : 1000);
    setActive(target);
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => {
      lockUntil.current = 0;
      window.dispatchEvent(new Event("scroll"));
    }, reduce ? 0 : 1050);
  };

  // Arrastar / deslizar a barra para ver as outras abas.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, offset: offset.current, moved: false, down: true, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      viewport.current?.setPointerCapture(d.id);
    }
    if (d.moved) {
      offset.current = clampOffset(d.offset + dx);
      apply(false);
    }
  };
  const onPointerUp = () => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (d.moved) {
      apply(true);
      scheduleReset();
      // o clique que encerra o arraste não navega
      window.setTimeout(() => (drag.current.moved = false), 0);
    }
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // Roda do mouse (horizontal ou com shift) percorre as abas.
  useEffect(() => {
    const vp = viewport.current;
    if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return;
      e.preventDefault();
      offset.current = clampOffset(offset.current - dx);
      apply(false);
      scheduleReset();
    };
    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => vp.removeEventListener("wheel", onWheel);
  }, [apply, clampOffset, scheduleReset]);

  return (
    <nav aria-label="Seções" className="section-tabs hero-land fixed inset-x-0 top-16 z-40 h-11">
      <button type="button" aria-label="Seção anterior" onClick={() => go(active - 1)} disabled={active === 0} className="section-tabs-arrow left-0">
        <Chevron className="rotate-180" />
      </button>
      <div
        ref={viewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        className="section-tabs-viewport relative h-full overflow-hidden"
      >
        <div ref={track} className="section-tabs-track flex h-full items-center gap-5 whitespace-nowrap">
          {labels.map((label, i) => {
            const distance = Math.abs(i - active);
            return (
              <button
                key={sectionIds[i]}
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "location" : undefined}
                data-distance={Math.min(distance, 3)}
                draggable={false}
                className={cn("section-tab cursor-pointer px-3.5 font-mono text-[11px] uppercase tracking-[0.18em]", i === active && "is-active")}
              >
                <span className="section-tab-index mr-1.5">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </button>
            );
          })}
        </div>
        <span aria-hidden className="section-tabs-reticle" />
      </div>
      <button type="button" aria-label="Próxima seção" onClick={() => go(active + 1)} disabled={active === sectionIds.length - 1} className="section-tabs-arrow right-0">
        <Chevron />
      </button>
    </nav>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cn("h-3.5 w-3.5", className)} aria-hidden>
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}
