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

const ACCENT = "#7dd3fc";

const nodes = hubNodes.map((n, i) => {
  const left = n.side === "left";
  const [sx, sy] = LEFT_START[n.slot];
  return {
    ...n,
    path: left ? LEFT_PATHS[n.slot] : mirrorPath(LEFT_PATHS[n.slot]),
    x: left ? sx : VB_W - sx,
    y: sy,
    port: { x: left ? 500 - HUB / 2 - 5 : 500 + HUB / 2, y: PORTS_Y[n.slot] },
    dur: 2.6 + (i % 3) * 0.35,
    begin: i * 0.35,
  };
});

/* ------------------------------ Estrelas (canvas) ------------------------- */
export function Starfield({ count = 140 }: { count?: number }) {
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
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const alpha = reduced ? st.a : st.a * (0.65 + 0.35 * Math.sin(t * st.s + i));
        const ox = (mouse.x * 18) / st.layer;
        const oy = (mouse.y * 18) / st.layer;
        ctx.beginPath();
        ctx.arc(st.x * w + ox, st.y * h + oy, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 240, 255, ${alpha})`;
        ctx.fill();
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
function Circuits({ active, reduced }: { active: HubNodeId | null; reduced: boolean }) {
  const glow = useId().replace(/:/g, "");
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
      <defs>
        <filter id={glow} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {[...LEFT_VIAS, ...LEFT_VIAS.map(([x, y]) => [VB_W - x, y])].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4.5" fill="#0b0c10" stroke="#22252f" strokeWidth="1.5" />
          <circle cx={x} cy={y} r="1.6" fill={ACCENT} fillOpacity="0.55" />
        </g>
      ))}

      {nodes.map((n) => {
        const on = active === n.id;
        const dur = on ? 1.4 : n.dur;
        return (
          <g key={n.id}>
            <path d={n.path} fill="none" stroke="#15171e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d={n.path}
              fill="none"
              stroke={on ? n.color : "rgba(125, 211, 252, 0.22)"}
              strokeWidth={on ? 2 : 1.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: "stroke 200ms" }}
            />
            {!reduced && (
              <>
                <path
                  d={n.path}
                  fill="none"
                  stroke={on ? n.color : ACCENT}
                  strokeOpacity={on ? 1 : 0.8}
                  strokeWidth={on ? 3 : 2}
                  strokeDasharray="40 300"
                  strokeLinecap="round"
                  filter={`url(#${glow})`}
                >
                  <animate attributeName="stroke-dashoffset" values="340;0" dur={`${dur}s`} begin={`${n.begin}s`} repeatCount="indefinite" />
                </path>
                <circle r={on ? 4 : 2.8} fill="#fff" filter={`url(#${glow})`}>
                  <animateMotion path={n.path} dur={`${dur}s`} begin={`${n.begin}s`} repeatCount="indefinite" />
                </circle>
              </>
            )}
            <rect
              x={n.port.x}
              y={n.port.y - 3}
              width="5"
              height="6"
              rx="1"
              fill={on ? n.color : ACCENT}
              filter={`url(#${glow})`}
              style={{ transition: "fill 200ms" }}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------- Núcleo: banco de dados 3D ---------------------- */
function DatabaseCore({ color, energized, reduced }: { color: string; energized: boolean; reduced: boolean }) {
  const id = useId().replace(/:/g, "");
  // Cilindro em perspectiva: topo em y=34, base em y=126, raio 46 x 13.
  const cx = 70;
  const rx = 46;
  const ry = 13;
  const top = 34;
  const bottom = 126;
  const body = `M ${cx - rx} ${top} V ${bottom} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bottom} V ${top} A ${rx} ${ry} 0 0 1 ${cx - rx} ${top} Z`;
  const levels = [top + 31, top + 62];

  return (
    <div className="absolute left-1/2 top-1/2 z-20 aspect-[140/160] w-[15%] -translate-x-1/2 -translate-y-1/2">
      <div
        aria-hidden
        className={`absolute -inset-[45%] rounded-full blur-3xl transition-all duration-700 ${
          energized ? "scale-110 opacity-90" : "scale-100 opacity-60"
        }`}
        style={{ background: `radial-gradient(circle, ${color}55, transparent 65%)` }}
      />
      <svg viewBox="0 0 140 160" className="relative h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}-glass`} x1="0" x2="1">
            <stop offset="0" stopColor="#0f172a" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#1e293b" stopOpacity="0.55" />
            <stop offset="1" stopColor="#0f172a" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`${id}-liquid`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} style={{ transition: "stop-color 600ms" }} />
            <stop offset="1" stopColor="#6366f1" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`${id}-shine`} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <path d={body} />
          </clipPath>
          <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* corpo de vidro */}
        <path d={body} fill={`url(#${id}-glass)`} />

        {/* líquido que enche e esvazia */}
        <g clipPath={`url(#${id}-clip)`}>
          <g>
            <rect x={cx - rx - 2} y="0" width={rx * 2 + 4} height="200" fill={`url(#${id}-liquid)`} opacity="0.85" />
            <ellipse cx={cx} cy="0" rx={rx} ry={ry} fill={color} opacity="0.95" filter={`url(#${id}-glow)`} style={{ transition: "fill 600ms" }} />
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
          {/* bolhas */}
          {!reduced &&
            [28, 52, 84, 104].map((x, i) => (
              <circle key={x} cx={x} r={1.6 + (i % 2)} fill="#fff" opacity="0.6">
                <animate attributeName="cy" values={`${bottom + 6};${top}`} dur={`${2.4 + i * 0.6}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0;0.7;0" dur={`${2.4 + i * 0.6}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
              </circle>
            ))}
        </g>

        {/* anéis dos discos */}
        {levels.map((y) => (
          <path
            key={y}
            d={`M ${cx - rx} ${y} A ${rx} ${ry} 0 0 0 ${cx + rx} ${y}`}
            fill="none"
            stroke="#7dd3fc"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        ))}
        <path d={`M ${cx - rx} ${bottom} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bottom}`} fill="none" stroke="#7dd3fc" strokeOpacity="0.7" strokeWidth="1.4" />
        <path d={`M ${cx - rx} ${top} V ${bottom} M ${cx + rx} ${top} V ${bottom}`} stroke="#7dd3fc" strokeOpacity="0.5" strokeWidth="1.2" />

        {/* tampa */}
        <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="#0b1220" stroke="#bae6fd" strokeOpacity="0.9" strokeWidth="1.5" filter={`url(#${id}-glow)`} />
        <ellipse cx={cx} cy={top} rx={rx - 12} ry={ry - 4} fill="none" stroke="#7dd3fc" strokeOpacity="0.35" strokeDasharray="3 4">
          {!reduced && <animate attributeName="stroke-dashoffset" values="0;-28" dur="2.5s" repeatCount="indefinite" />}
        </ellipse>

        {/* reflexo */}
        <path d={body} fill={`url(#${id}-shine)`} />

        {/* luzes de atividade */}
        {levels.concat([bottom - 14]).map((y, i) => (
          <circle key={y} cx={cx + rx - 10} cy={y - 10} r="2" fill={i === 1 ? color : "#7dd3fc"} filter={`url(#${id}-glow)`}>
            {!reduced && <animate attributeName="opacity" values="1;0.2;1" dur={`${1.2 + i * 0.5}s`} repeatCount="indefinite" />}
          </circle>
        ))}
      </svg>
    </div>
  );
}

/* --------------------------------- Stage ---------------------------------- */
export function StackHub({ text }: { text: HubText }) {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<HubNodeId | null>(null);
  const [auto, setAuto] = useState<HubNodeId | null>(null);
  const userTouched = useRef(false);

  // Destaca uma ferramenta por vez enquanto ninguém interage.
  useEffect(() => {
    if (reduced) return;
    let i = 0;
    const id = window.setInterval(() => {
      if (userTouched.current) return;
      setAuto(nodes[i % nodes.length].id);
      i++;
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  const current = active ?? auto;
  const currentNode = nodes.find((n) => n.id === current);

  const select = (id: HubNodeId | null) => {
    userTouched.current = id !== null;
    setActive(id);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
        <Circuits active={current} reduced={reduced} />
        <DatabaseCore color={currentNode?.color ?? ACCENT} energized={!!current} reduced={reduced} />

        {nodes.map((n) => {
          const on = current === n.id;
          const left = n.side === "left";
          return (
            <div
              key={n.id}
              className="absolute z-20 h-0 w-0"
              style={{ left: `${(n.x / VB_W) * 100}%`, top: `${(n.y / VB_H) * 100}%` }}
            >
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
                  className={`absolute left-0 top-0 block h-8 w-8 -translate-x-1/2 -translate-y-1/2 sm:h-12 sm:w-12`}
                >
                  <span className={`relative block h-full w-full ${reduced ? "" : "float-node"}`}>
                    <span
                      aria-hidden
                      className={`absolute -inset-2 rounded-full blur-md transition-opacity duration-300 ${on ? "opacity-90" : "opacity-0"}`}
                      style={{ background: n.color }}
                    />
                    <span
                      className={`relative grid h-full w-full place-items-center rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] ring-2 transition-all duration-300 ${
                        on ? "scale-110 ring-[color:var(--node)]" : "ring-white/10"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={n.logo} alt="" className="h-[58%] w-[58%] object-contain" draggable={false} />
                    </span>
                  </span>
                </span>
                <span
                  className={`absolute top-0 hidden -translate-y-1/2 whitespace-nowrap rounded-full border bg-zinc-950/80 px-2.5 py-1 text-xs font-medium backdrop-blur-md transition-colors duration-300 sm:block ${
                    left ? "right-[34px]" : "left-[34px]"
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
