"use client";

// Peças "tech" do hero: título que se decifra quando a intro termina e um
// terminal que digita o que está rodando. Leves: só texto e setTimeout,
// pausados fora da tela e desligados com "reduzir movimento".

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXYZ";

/** Texto que embaralha e se resolve letra por letra quando a intro sai. */
export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const chars = [...text];
      const tick = (now: number) => {
        const t = now - start;
        let done = true;
        const out = chars.map((c, i) => {
          if (c === " ") return c;
          const revealAt = 180 + i * 28;
          if (t >= revealAt) return c;
          done = false;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        setShown(out.join(""));
        if (!done) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("intro:exit", run, { once: true });
    return () => {
      window.removeEventListener("intro:exit", run);
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}

/** Linha de terminal que digita, segura e troca de comando. */
export function HeroTerminal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [text, setText] = useState(lines[0]);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    let visible = true;
    let timer = 0;
    let line = 0;
    let i = 0;
    const step = () => {
      if (!visible) return;
      const full = lines[line];
      if (i <= full.length) {
        setText(full.slice(0, i));
        setDone(i === full.length);
        i++;
        timer = window.setTimeout(step, i > full.length ? 1700 : 34);
      } else {
        line = (line + 1) % lines.length;
        i = 0;
        timer = window.setTimeout(step, 120);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      clearTimeout(timer);
      if (visible) timer = window.setTimeout(step, 400);
    });
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [lines]);

  return (
    <div
      ref={ref}
      className="mx-auto mt-8 flex w-full max-w-[340px] items-center gap-2 text-left sm:max-w-[400px] rounded-lg border border-line bg-black/50 px-3.5 py-2 font-mono text-[11px] text-zinc-300 sm:text-xs"
    >
      <span className="text-accent">~/felipe</span>
      <span className="text-zinc-600">$</span>
      <span className="truncate">{text}</span>
      <span aria-hidden className={`term-caret h-3.5 w-[7px] bg-zinc-300 ${done ? "" : "opacity-100"}`} />
    </div>
  );
}
