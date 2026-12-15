"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Content } from "@/content/site";
import { Container } from "./sections";
import { cn } from "@/lib/utils";

const STEP_MS = 4200;

/**
 * Exemplo interativo: um lead percorre o fluxo formulário -> validação ->
 * banco -> WhatsApp. Roda sozinho quando a seção está na tela; clicar numa
 * etapa leva até ela e pausa por alguns segundos.
 */
export function Examples({ t }: { t: Content }) {
  const ex = t.examples;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLElement>(null);
  const resume = useRef<number>(0);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible && !reduced;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % ex.steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, step, ex.steps.length]);

  const choose = useCallback((i: number) => {
    setStep(i);
    setPlaying(false);
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => setPlaying(true), 9000);
  }, []);

  const toggle = () => {
    window.clearTimeout(resume.current);
    setPlaying((p) => !p);
  };

  return (
    <section ref={root} id="exemplos" className="relative scroll-mt-28 overflow-hidden border-t border-line py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl" data-reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span className="beam-line h-px w-8 bg-accent/30" aria-hidden />
            {ex.eyebrow}
          </p>
          <h2 className="text-gradient mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{ex.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{ex.subtitle}</p>
        </div>

        <div data-reveal className="mt-14">
        <div className={cn("ex grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10", running && "is-running")} data-step={step}>
          {/* etapas */}
          <div>
          <ol className="relative grid gap-2" role="tablist" aria-label={ex.title}>
            <span aria-hidden className="absolute bottom-6 left-[35px] top-6 w-px bg-white/10" />
            <span aria-hidden className="ex-rail absolute left-[35px] top-6 w-px origin-top bg-white" style={{ height: "calc(100% - 3rem)", transform: `scaleY(${step / (ex.steps.length - 1)})` }} />
            {ex.steps.map((s, i) => {
              const on = i === step;
              const done = i < step;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => choose(i)}
                    className={cn("ex-step group relative flex w-full cursor-pointer items-start gap-4 rounded-2xl p-3 text-left transition-colors duration-300", on ? "bg-white/[0.04]" : "hover:bg-white/[0.02]")}
                  >
                    <span
                      className={cn(
                        "relative z-10 grid h-[22px] w-[22px] shrink-0 translate-x-[1px] place-items-center rounded-full border font-mono text-[10px] transition-all duration-500",
                        on ? "scale-125 border-white bg-white text-black shadow-[0_0_18px_rgb(var(--fg-rgb)/0.5)]" : done ? "border-white/60 bg-black text-white" : "border-white/20 bg-black text-zinc-500",
                      )}
                      style={{ marginLeft: 12 }}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("block font-medium transition-colors", on ? "text-white" : "text-zinc-400 group-hover:text-zinc-200")}>{s.title}</span>
                      <span className={cn("ex-desc grid transition-[grid-template-rows,opacity] duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                        <span className="overflow-hidden">
                          <span className="block pt-1.5 text-sm leading-relaxed text-muted">{s.description}</span>
                        </span>
                      </span>
                      {on && (
                        <span aria-hidden className="mt-3 block h-px w-full overflow-hidden bg-white/10">
                          <span key={`${step}-${running}`} className="ex-timer block h-full w-full origin-left bg-white" style={{ animationDuration: `${STEP_MS}ms` }} />
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
            <div className="mt-2 pl-3">
              <button type="button" onClick={toggle} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:border-white/30 hover:text-white">
                {playing ? (
                  <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden><path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" /></svg>
                ) : (
                  <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
                )}
                {playing ? ex.pause : ex.play}
              </button>
            </div>
          </div>

          {/* palco */}
          <div className="card relative overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-3 truncate font-mono text-xs text-muted">{ex.file}</span>
              <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-zinc-200">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-zinc-200" /> {ex.live}
              </span>
            </div>

            {/* pipeline com pacote viajando */}
            <div className="relative px-5 pt-5">
              <div className="relative flex items-center justify-between">
                <span aria-hidden className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-white/10" />
                <span aria-hidden className="ex-pipe absolute left-4 top-1/2 h-px -translate-y-1/2 origin-left bg-white" style={{ width: "calc(100% - 2rem)", transform: `translateY(-50%) scaleX(${step / 3})` }} />
                <span aria-hidden className="ex-packet absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgb(var(--fg-rgb)/0.6)]" style={{ left: `calc(1rem + (100% - 2rem) * ${step / 3} - 4px)` }} />
                {["form", "n8n", "db", "wa"].map((k, i) => (
                  <span key={k} className={cn("relative z-10 grid h-9 w-9 place-items-center rounded-xl border bg-[var(--s0)] transition-all duration-500", i <= step ? "border-white/70 text-white" : "border-white/10 text-zinc-600", i === step && "scale-110 shadow-[0_0_20px_rgb(var(--fg-rgb)/0.25)]")}>
                    <StageIcon k={k} />
                  </span>
                ))}
              </div>
            </div>

            <div className="relative h-[370px] sm:h-[340px]">
              <Panel on={step === 0}>
                <div className="mx-auto w-full max-w-sm space-y-2.5">
                  {[
                    [ex.form.name, "Ana Souza"],
                    [ex.form.company, "Café Aurora"],
                    [ex.form.email, "ana@cafeaurora.com.br"],
                    [ex.form.phone, "+55 11 9XXXX-1234"],
                  ].map(([label, value], i) => (
                    <div key={label} className="ex-field rounded-lg border border-line bg-white/[0.03] px-3 py-2" style={{ ["--d" as string]: `${i * 380}ms` }}>
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">{label}</p>
                      <p className="mt-0.5 text-sm text-white">
                        <span className="ex-type inline-block max-w-full overflow-hidden whitespace-nowrap align-bottom" style={{ ["--d" as string]: `${i * 380 + 150}ms`, ["--n" as string]: value.length }}>
                          {value}
                        </span>
                        <span className="ex-caret ml-px inline-block h-3.5 w-px translate-y-0.5 bg-white" />
                      </p>
                    </div>
                  ))}
                  <div className="ex-submit flex justify-end pt-1">
                    <span className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black">{ex.form.submit} →</span>
                  </div>
                </div>
              </Panel>

              <Panel on={step === 1}>
                <div className="w-full font-mono text-[12px] leading-6 sm:text-[13px]">
                  <p className="text-zinc-500">{"{"}</p>
                  {[
                    ["email", '"ana@cafeaurora.com.br"', "✓ válido"],
                    ["phone", '"+55 11 9XXXX-1234"', "✓ WhatsApp"],
                    ["company", '"Café Aurora"', "✓"],
                  ].map(([k, v, ok], i) => (
                    <p key={k} className="ex-line flex flex-wrap items-center gap-x-2 pl-4" style={{ ["--d" as string]: `${i * 260}ms` }}>
                      <span className="text-zinc-400">{k}:</span> <span className="truncate text-white">{v}</span>
                      <span className="ex-check rounded border border-white/25 px-1.5 text-[10px] leading-4 text-zinc-200" style={{ ["--d" as string]: `${i * 260 + 400}ms` }}>
                        {ok}
                      </span>
                    </p>
                  ))}
                  {[
                    ["city", '"São Paulo"'],
                    ["segment", '"Alimentação"'],
                    ["score", "87"],
                  ].map(([k, v], i) => (
                    <p key={k} className="ex-line ex-enrich pl-4" style={{ ["--d" as string]: `${1200 + i * 260}ms` }}>
                      <span className="mr-2 text-white">+</span>
                      <span className="text-zinc-400">{k}:</span> <span className="text-white">{v}</span>
                    </p>
                  ))}
                  <p className="text-zinc-500">{"}"}</p>
                </div>
              </Panel>

              <Panel on={step === 2}>
                <div className="w-full overflow-hidden rounded-xl border border-line font-mono text-[11px] sm:text-xs">
                  <div className="grid grid-cols-[1.1fr_1.4fr_1fr_0.7fr] gap-2 border-b border-line bg-white/[0.04] px-3 py-2 uppercase tracking-wider text-zinc-500">
                    <span>id</span>
                    <span>lead</span>
                    <span>segment</span>
                    <span>score</span>
                  </div>
                  <div className="ex-row-new grid grid-cols-[1.1fr_1.4fr_1fr_0.7fr] gap-2 border-b border-line px-3 py-2.5 text-white">
                    <span>#0142</span>
                    <span className="truncate">Ana Souza</span>
                    <span className="truncate">Alimentação</span>
                    <span>87</span>
                  </div>
                  {[
                    ["#0141", "Bruno Lima", "Varejo", "72"],
                    ["#0140", "Carla Dias", "Saúde", "65"],
                    ["#0139", "Diego Reis", "Serviços", "58"],
                  ].map((r, i) => (
                    <div key={r[0]} className="ex-row-old grid grid-cols-[1.1fr_1.4fr_1fr_0.7fr] gap-2 border-b border-line px-3 py-2.5 text-zinc-500 last:border-b-0" style={{ ["--d" as string]: `${i * 60}ms` }}>
                      {r.map((c) => (
                        <span key={c} className="truncate">
                          {c}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel on={step === 3}>
                <div className="mx-auto w-full max-w-sm">
                  <div className="flex items-center gap-3 border-b border-line pb-3">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-semibold text-black">FS</span>
                    <div>
                      <p className="text-sm font-medium">Felipe Silva</p>
                      <p className="font-mono text-[10px] text-zinc-500">online</p>
                    </div>
                  </div>
                  <div className="relative mt-4 min-h-[120px]">
                    <div className="ex-typing absolute left-0 top-0 flex gap-1 rounded-2xl rounded-tl-sm border border-line bg-white/[0.04] px-3 py-2.5">
                      <span className="ex-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
                      <span className="ex-dot h-1.5 w-1.5 rounded-full bg-zinc-300" style={{ animationDelay: "0.15s" }} />
                      <span className="ex-dot h-1.5 w-1.5 rounded-full bg-zinc-300" style={{ animationDelay: "0.3s" }} />
                    </div>
                    <div className="ex-bubble max-w-[92%] rounded-2xl rounded-tl-sm border border-white/20 bg-white/[0.07] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-100">
                      {ex.message}
                      <span className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-zinc-400">
                        10:42
                        <svg viewBox="0 0 18 12" className="ex-ticks h-3 w-4" aria-hidden>
                          <path d="M1 6.5 4.5 10 11 2M7 8.5 8.5 10 15 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Panel>
            </div>

            {/* log */}
            <div className="border-t border-line bg-black/40 px-5 py-3 font-mono text-[11px] leading-6 sm:text-xs">
              {ex.steps.map((s, i) => (
                <p key={s.log} className={cn("flex items-center gap-2 transition-all duration-500", i <= step ? "text-zinc-300 opacity-100" : "text-zinc-600 opacity-40")}>
                  <span className={cn("grid h-3.5 w-3.5 place-items-center rounded-full border text-[8px]", i < step ? "border-white/50 text-white" : i === step ? "ex-spin border-white border-t-transparent" : "border-white/15")}>
                    {i < step ? "✓" : ""}
                  </span>
                  <span className="text-zinc-600">{String(i + 1).padStart(2, "0")}</span>
                  {s.log}
                </p>
              ))}
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-zinc-600">* {ex.demo}</p>
            </div>
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}

function Panel({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <div aria-hidden={!on} className={cn("ex-panel absolute inset-0 flex items-center px-5 py-6", on && "is-active")}>
      {children}
    </div>
  );
}

function StageIcon({ k }: { k: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (k === "form")
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
        <rect x="3.5" y="2.5" width="13" height="15" rx="2" {...common} />
        <path d="M6.5 7h7M6.5 10h7M6.5 13h4" {...common} />
      </svg>
    );
  if (k === "n8n")
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
        <circle cx="4" cy="10" r="2" {...common} />
        <circle cx="16" cy="5" r="2" {...common} />
        <circle cx="16" cy="15" r="2" {...common} />
        <path d="M6 10h3l5-5M9 10l5 5" {...common} />
      </svg>
    );
  if (k === "db")
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
        <ellipse cx="10" cy="5" rx="6" ry="2.5" {...common} />
        <path d="M4 5v10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V5M4 10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" {...common} />
      </svg>
    );
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
      <path d="M10 2.5a7.5 7.5 0 0 0-6.5 11.2L2.5 17.5l3.9-1A7.5 7.5 0 1 0 10 2.5Z" {...common} />
      <path d="M7.5 8.5c.5 1.6 1.9 3 3.5 3.5" {...common} />
    </svg>
  );
}
