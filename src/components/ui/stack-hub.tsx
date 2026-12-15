"use client";

// Hub de stacks do hero: a foto no centro, ligada por circuitos animados às
// ferramentas principais. Adaptado da ideia de um hero com hub central e nós
// flutuantes, sem nada de cripto e com a identidade visual do portfólio.

import { useEffect, useId, useRef, useState } from "react";
import { hubNodes, type HubNodeId } from "@/content/site";
import { usePrefersReducedMotion } from "./use-reduced-motion";

type HubText = {
  label: string;
  hint: string;
  nodes: Record<HubNodeId, { role: string; description: string }>;
};

/* ----------------------------- Geometria (SVG) ---------------------------- */
// viewBox 1000 x 520, hub central de 140 x 140 em (500, 260).
const VB_W = 1000;
const VB_H = 520;
const HUB = 140;

const LEFT_PATHS = [
  "M 180 130 L 290 130 L 355 195 L 400 195 L 430 225",
  "M 120 260 L 250 260 L 280 290 L 360 290 L 390 260 L 430 260",
  "M 200 390 L 290 390 L 355 325 L 400 325 L 430 295",
];
const LEFT_VIAS = [
  [290, 130], [355, 195], [400, 195],
  [250, 260], [280, 290], [360, 290], [390, 260],
  [290, 390], [355, 325], [400, 325],
];
const LEFT_START = [
  [180, 130],
  [120, 260],
  [200, 390],
];
const PORTS_Y = [225, 260, 295];

const mirrorPath = (d: string) =>
  d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${VB_W - Number(x)} ${y}`);

const ACCENT = "var(--fg)";

// No celular o palco fica em pé: as coordenadas são transpostas (x <-> y),
// as ferramentas da esquerda vão para cima e as da direita para baixo.
const M_W = VB_H; // 520
const M_Y0 = 120;
const M_H = VB_W - M_Y0 * 2; // 760
// comprime a vertical para o palco não ficar alto demais
const sq = (x: number) => 500 + (x - 500) * 0.8;
const transposePath = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${y} ${sq(Number(x))}`);

const nodes = hubNodes.map((n, i) => {
  const left = n.side === "left";
  const [sx, sy] = LEFT_START[n.slot];
  return {
    ...n,
    path: left ? LEFT_PATHS[n.slot] : mirrorPath(LEFT_PATHS[n.slot]),
    x: left ? sx : VB_W - sx,
    y: sy,
    port: { x: left ? 500 - HUB / 2 - 5 : 500 + HUB / 2, y: PORTS_Y[n.slot] },
    mPath: transposePath(left ? LEFT_PATHS[n.slot] : mirrorPath(LEFT_PATHS[n.slot])),
    dur: 2.6 + (i % 3) * 0.35,
    begin: i * 0.35,
  };
});

/* ------------------------------ Estrelas (canvas) ------------------------- */
export function Starfield({ count = 90 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.2,
      a: 0.15 + Math.random() * 0.6,
      s: 0.5 + Math.random() * 2,
      layer: 1 + Math.floor(Math.random() * 3),
    }));

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    let t = 0;
    let visible = true;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${getComputedStyle(document.documentElement).getPropertyValue("--fg-rgb").trim() || "255 255 255"})`;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const alpha = reduced ? st.a : st.a * (0.65 + 0.35 * Math.sin(t * st.s + i));
        const ox = (mouse.x * 18) / st.layer;
        const oy = (mouse.y * 18) / st.layer;
        ctx.globalAlpha = alpha;
        ctx.fillRect(st.x * w + ox, st.y * h + oy, st.r * 1.6, st.r * 1.6);
      }
    };

    const loop = () => {
      t += 0.016;
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    });

    window.addEventListener("resize", resize);
    if (reduced) {
      draw();
    } else {
      window.addEventListener("pointermove", onMove);
      io.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [count, reduced]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />;
}

/* --------------------------------- Circuitos ------------------------------ */
function Circuits({ active, reduced, vertical }: { active: HubNodeId | null; reduced: boolean; vertical: boolean }) {
  const vias = [...LEFT_VIAS, ...LEFT_VIAS.map(([x, y]) => [VB_W - x, y])].map(([x, y]) => (vertical ? [y, sq(x)] : [x, y]));
  return (
    <svg viewBox={vertical ? `0 ${M_Y0} ${M_W} ${M_H}` : `0 0 ${VB_W} ${VB_H}`} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">

      {vias.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4.5" fill="var(--s0)" stroke="var(--s2)" strokeWidth="1.5" />
          <circle cx={x} cy={y} r="1.6" fill={ACCENT} fillOpacity="0.55" />
        </g>
      ))}

      {nodes.map((n) => {
        const on = active === n.id;
        const dur = on ? 1.4 : n.dur;
        const path = vertical ? n.mPath : n.path;
        return (
          <g key={n.id}>
            <path d={path} fill="none" stroke="var(--s1)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d={path}
              fill="none"
              stroke={on ? n.color : "rgb(var(--fg-rgb)/0.22)"}
              strokeWidth={on ? 2 : 1.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: "stroke 200ms" }}
            />
            {!reduced && (
              <>
                <path
                  d={path}
                  fill="none"
                  stroke={on ? n.color : ACCENT}
                  strokeOpacity={on ? 1 : 0.8}
                  strokeWidth={on ? 3 : 2}
                  strokeDasharray="40 300"
                  strokeLinecap="round"
                >
                  <animate attributeName="stroke-dashoffset" values="340;0" dur={`${dur}s`} begin={`${n.begin}s`} repeatCount="indefinite" />
                </path>
                <circle r={on ? 4 : 2.8} fill="var(--fg)">
                  <animateMotion path={path} dur={`${dur}s`} begin={`${n.begin}s`} repeatCount="indefinite" />
                </circle>
              </>
            )}
            <rect
              x={vertical ? n.port.y - 3 : n.port.x}
              y={vertical ? sq(n.port.x) : n.port.y - 3}
              width={vertical ? 6 : 5}
              height={vertical ? 5 : 6}
              rx="1"
              fill={on ? n.color : ACCENT}
              style={{ transition: "fill 200ms" }}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------- Núcleo: banco de dados 3D ---------------------- */
// Monocromático, no espírito do Resend: vidro escuro, traço branco fino e um
// "líquido" de dados que enche e esvazia. Sem filtros SVG (mais leve).
function DatabaseCore({ energized, reduced, vertical }: { energized: boolean; reduced: boolean; vertical: boolean }) {
  const id = useId().replace(/:/g, "");
  // Cilindro em perspectiva: topo em y=34, base em y=126, raio 46 x 13.
  const cx = 70;
  const rx = 46;
  const ry = 13;
  const top = 34;
  const bottom = 126;
  const body = `M ${cx - rx} ${top} V ${bottom} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bottom} V ${top} A ${rx} ${ry} 0 0 1 ${cx - rx} ${top} Z`;
  const levels = [top + 31, top + 62];
  const rows = [10, 20, 30, 40, 50, 60, 70, 80];

  return (
    <div className={`absolute left-1/2 top-1/2 z-20 aspect-[140/160] -translate-x-1/2 -translate-y-1/2 ${vertical ? "w-[30%]" : "w-[15%]"}`}>
      <div
        aria-hidden
        className={`absolute -inset-[60%] rounded-full transition-opacity duration-700 ${energized ? "opacity-100" : "opacity-60"}`}
        style={{ background: "radial-gradient(closest-side, rgb(var(--fg-rgb) / 0.14), transparent)" }}
      />
      <svg viewBox="0 0 140 160" className="db-core relative h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}-glass`} x1="0" x2="1">
            <stop offset="0" stopColor="var(--s0)" />
            <stop offset="0.5" stopColor="var(--s1)" />
            <stop offset="1" stopColor="var(--s0)" />
          </linearGradient>
          <linearGradient id={`${id}-liquid`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--fg)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--fg)" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={`${id}-shine`} x1="0" x2="1">
            <stop offset="0" stopColor="var(--fg)" stopOpacity="0" />
            <stop offset="0.22" stopColor="var(--fg)" stopOpacity="0.14" />
            <stop offset="0.34" stopColor="var(--fg)" stopOpacity="0" />
          </linearGradient>
          {/* metal prateado (tema claro) — ids fixos para o CSS poder referenciar */}
          <linearGradient id="db-silver-body" x1="0" x2="1">
            <stop offset="0" stopColor="#71717a" />
            <stop offset="0.14" stopColor="#c4c4cc" />
            <stop offset="0.3" stopColor="#fbfbfc" />
            <stop offset="0.46" stopColor="#d4d4d8" />
            <stop offset="0.62" stopColor="#a1a1aa" />
            <stop offset="0.8" stopColor="#e4e4e7" />
            <stop offset="1" stopColor="#6b6b74" />
          </linearGradient>
          <linearGradient id="db-silver-cap" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#d9d9de" />
            <stop offset="1" stopColor="#9a9aa3" />
          </linearGradient>
          <linearGradient id="db-silver-line" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#3f3f46" />
            <stop offset="0.5" stopColor="#8b8b94" />
            <stop offset="1" stopColor="#27272a" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <path d={body} />
          </clipPath>
        </defs>

        {/* corpo de vidro */}
        <path d={body} fill={`url(#${id}-glass)`} />
        <path d={body} fill="url(#db-silver-body)" className="db-silver" />

        {/* dados que enchem e esvaziam */}
        <g clipPath={`url(#${id}-clip)`}>
          <g>
            <rect x={cx - rx - 2} y="0" width={rx * 2 + 4} height="200" fill={`url(#${id}-liquid)`} />
            {rows.map((y) => (
              <line key={y} x1={cx - rx} x2={cx + rx} y1={y} y2={y} stroke="var(--fg)" strokeOpacity="0.12" strokeDasharray="2 3" />
            ))}
            <ellipse cx={cx} cy="0" rx={rx} ry={ry} fill="var(--fg)" fillOpacity="0.1" stroke="var(--fg)" strokeOpacity="0.85" strokeWidth="1.2" />
            {!reduced && (
              <animateTransform
                attributeName="transform"
                type="translate"
                values={`0 ${bottom}; 0 ${top + 8}; 0 ${top + 8}; 0 ${bottom}`}
                keyTimes="0; 0.45; 0.6; 1"
                dur="7s"
                calcMode="spline"
                keySplines="0.4 0 0.2 1; 0 0 1 1; 0.4 0 0.2 1"
                repeatCount="indefinite"
              />
            )}
            {reduced && <animateTransform attributeName="transform" type="translate" values={`0 ${top + 40}`} dur="1s" fill="freeze" />}
          </g>
        </g>

        {/* contorno energizado: halo fixo + pulsos de luz percorrendo as bordas */}
        <path d={body} fill="none" stroke="var(--fg)" strokeOpacity={energized ? 0.95 : 0.75} strokeWidth="1.6" className="db-outline db-line" style={{ transition: "stroke-opacity 500ms" }} />
        {!reduced && (
          <>
            <path d={body} fill="none" stroke="var(--fg)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="22 300" className="db-pulse" pathLength={322}>
              <animate attributeName="stroke-dashoffset" values="322;0" dur="2.6s" repeatCount="indefinite" />
            </path>
            <path d={body} fill="none" stroke="var(--fg)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="14 308" className="db-pulse" pathLength={322}>
              <animate attributeName="stroke-dashoffset" values="161;-161" dur="2.6s" repeatCount="indefinite" />
            </path>
          </>
        )}

        {/* anéis dos discos e laterais */}
        {levels.map((y) => (
          <path key={y} d={`M ${cx - rx} ${y} A ${rx} ${ry} 0 0 0 ${cx + rx} ${y}`} fill="none" stroke="var(--fg)" strokeOpacity="0.22" strokeWidth="1" />
        ))}
        <path d={`M ${cx - rx} ${bottom} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bottom}`} fill="none" stroke="var(--fg)" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d={`M ${cx - rx} ${top} V ${bottom} M ${cx + rx} ${top} V ${bottom}`} stroke="var(--fg)" strokeOpacity="0.35" strokeWidth="1" />

        {/* tampa */}
        <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="var(--s0)" stroke="var(--fg)" strokeOpacity="1" strokeWidth="1.6" className="db-cap db-line" />
        {!reduced && (
          <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="none" stroke="var(--fg)" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="16 140" pathLength={156} className="db-pulse">
            <animate attributeName="stroke-dashoffset" values="0;-156" dur="1.8s" repeatCount="indefinite" />
          </ellipse>
        )}
        <ellipse cx={cx} cy={top} rx={rx - 12} ry={ry - 4} fill="none" stroke="var(--fg)" strokeOpacity="0.25" strokeDasharray="3 4">
          {!reduced && <animate attributeName="stroke-dashoffset" values="0;-28" dur="3s" repeatCount="indefinite" />}
        </ellipse>

        {/* reflexo */}
        <path d={body} fill={`url(#${id}-shine)`} />

        {/* luzes de atividade */}
        {levels.concat([bottom - 14]).map((y, i) => (
          <circle key={y} cx={cx + rx - 10} cy={y - 10} r="1.6" fill="var(--fg)" className="db-led">
            {!reduced && <animate attributeName="opacity" values="0.9;0.15;0.9" dur={`${1.4 + i * 0.5}s`} repeatCount="indefinite" />}
          </circle>
        ))}
      </svg>
    </div>
  );
}

/* --------------------------------- Stage ---------------------------------- */
function useIsNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return narrow;
}

export function StackHub({ text }: { text: HubText }) {
  const reduced = usePrefersReducedMotion();
  const vertical = useIsNarrow();
  const [active, setActive] = useState<HubNodeId | null>(null);
  const [auto, setAuto] = useState<HubNodeId | null>(null);
  const userTouched = useRef(false);

  // Destaca uma ferramenta por vez enquanto ninguém interage.
  useEffect(() => {
    if (reduced) return;
    let i = 0;
    const id = window.setInterval(() => {
      if (userTouched.current || !onScreen.current) return;
      setAuto(nodes[i % nodes.length].id);
      i++;
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Pausa as animações SVG e o ciclo automático quando o hub sai da tela.
  const stageRef = useRef<HTMLDivElement | null>(null);
  const onScreen = useRef(true);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      onScreen.current = e.isIntersecting;
      el.querySelectorAll("svg").forEach((svg) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = active ?? auto;
  const currentNode = nodes.find((n) => n.id === current);

  const select = (id: HubNodeId | null) => {
    userTouched.current = id !== null;
    setActive(id);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div ref={stageRef} className="relative w-full" style={{ aspectRatio: vertical ? `${M_W} / ${M_H}` : `${VB_W} / ${VB_H}` }}>
        <Circuits active={current} reduced={reduced} vertical={vertical} />
        <DatabaseCore energized={!!current} reduced={reduced} vertical={vertical} />

        {nodes.map((n) => {
          const on = current === n.id;
          const left = n.side === "left";
          const pos = vertical
            ? { left: `${(n.y / M_W) * 100}%`, top: `${((sq(n.x) - M_Y0) / M_H) * 100}%` }
            : { left: `${(n.x / VB_W) * 100}%`, top: `${(n.y / VB_H) * 100}%` };
          return (
            <div key={n.id} className="absolute z-20 h-0 w-0" style={pos}>
              <button
                type="button"
                aria-pressed={active === n.id}
                aria-label={`${n.name}: ${text.nodes[n.id].description}`}
                onPointerEnter={() => select(n.id)}
                onPointerLeave={() => select(null)}
                onFocus={() => select(n.id)}
                onBlur={() => select(null)}
                onClick={() => select(n.id)}
                style={{ ["--node" as string]: n.color, ["--float-delay" as string]: `${-n.slot * 1.3}s` }}
                className="group absolute left-0 top-0 block"
              >
                <span
                  className={`absolute left-0 top-0 block h-12 w-12 -translate-x-1/2 -translate-y-1/2`}
                >
                  <span className={`relative block h-full w-full ${reduced ? "" : "float-node"}`}>
                    <span
                      aria-hidden
                      className={`absolute inset-0 rounded-full transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                      style={{ boxShadow: "0 0 22px 3px rgb(var(--fg-rgb) / 0.45)" }}
                    />
                    <span
                      className={`relative grid h-full w-full place-items-center rounded-full bg-[#fff] shadow-[0_6px_20px_rgba(0,0,0,0.25)] ring-2 transition-all duration-300 ${
                        on ? "scale-110 ring-[color:var(--node)]" : "ring-white/10"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={n.logo} alt="" className="h-[58%] w-[58%] object-contain" draggable={false} />
                    </span>
                  </span>
                </span>
                <span
                  className={`absolute whitespace-nowrap rounded-full border bg-zinc-950/95 px-2.5 py-1 font-medium transition-colors duration-300 ${
                    vertical
                      ? `left-0 -translate-x-1/2 text-[11px] ${left ? "bottom-[32px]" : "top-[32px]"}`
                      : `top-0 -translate-y-1/2 text-xs ${left ? "right-[34px]" : "left-[34px]"}`
                  } ${on ? "border-[color:var(--node)] text-white" : "border-white/10 text-zinc-300"}`}
                >
                  {n.name}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Legenda da ferramenta em destaque */}
      <div className="mx-auto mt-2 flex min-h-[64px] max-w-xl flex-col items-center px-4 text-center" aria-live="polite">
        {currentNode ? (
          <>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: currentNode.color }} />
              <span className="text-white">{currentNode.name}</span>
              <span className="text-zinc-500">/ {text.nodes[currentNode.id].role}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{text.nodes[currentNode.id].description}</p>
          </>
        ) : (
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            {text.label} · {text.hint}
          </p>
        )}
      </div>
    </div>
  );
}
