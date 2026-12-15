"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { sectionIds } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Barra de abas fixa logo abaixo do header. Mostra a seção atual como um
 * carrossel: a aba ativa fica centralizada, branca e ampliada; as demais
 * ficam apagadas e somem nas bordas por uma máscara com efeito inset.
 */
export function SectionTabs({ labels }: { labels: string[] }) {
  const [active, setActive] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  // Detecta a seção atual pela posição de rolagem.
  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = 108 + window.innerHeight * 0.3;
      let current = 0;
      sections.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      // No fim da página, a última seção é a atual.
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

  // Centraliza a aba ativa deslocando a trilha.
  useLayoutEffect(() => {
    const center = () => {
      const vp = viewport.current;
      const tr = track.current;
      const item = items.current[active];
      if (!vp || !tr || !item) return;
      const x = vp.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
      tr.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, [active]);

  const go = (i: number) => {
    document.getElementById(sectionIds[i])?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav aria-label="Seções" className="section-tabs hero-land fixed inset-x-0 top-16 z-40 h-11">
      <div ref={viewport} className="section-tabs-viewport relative h-full overflow-hidden">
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
                className={cn("section-tab px-3.5 font-mono text-[11px] uppercase tracking-[0.18em]", i === active && "is-active")}
              >
                <span className="section-tab-index mr-1.5">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </button>
            );
          })}
        </div>
        <span aria-hidden className="section-tabs-reticle" />
      </div>
    </nav>
  );
}
