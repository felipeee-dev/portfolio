"use client";

// Hub de stacks do hero: a foto no centro, ligada por circuitos animados às
// ferramentas principais. Adaptado da ideia de um hero com hub central e nós
// flutuantes, sem nada de cripto e com a identidade visual do portfólio.

import { useCallback, useEffect, useId, useRef, useState } from "react";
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

/* ----------------------------------- Hub ---------------------------------- */
function Core({ photo, name, energized }: { photo: string | null; name: string; energized: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -16,
      y: ((e.clientX - r.left) / r.width - 0.5) * 18,
    });
  }, []);

  return (
    <div
      className="absolute left-1/2 top-1/2 z-20 aspect-square w-[14%] -translate-x-1/2 -translate-y-1/2"
      style={{ perspective: "700px" }}
    >
      <div
        aria-hidden
        className={`absolute -inset-[35%] rounded-full bg-sky-400/25 blur-3xl transition-all duration-500 ${
          energized ? "scale-110 opacity-100" : "scale-100 opacity-60"
        }`}
      />
      <div
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
        className="hub-ring relative h-full w-full rounded-[28%] p-[3px] shadow-[0_18px_60px_rgba(56,189,248,0.35)] transition-transform duration-200"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[26%] bg-[radial-gradient(circle_at_50%_30%,#3f3f46,#0c0c0e_75%)]">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={name} className="h-full w-full object-cover" draggable={false} />
          ) : (
            <span className="grid h-full w-full place-items-center font-mono text-2xl text-zinc-400">FS</span>
          )}
          <div aria-hidden className="absolute inset-x-[15%] top-[4%] h-px bg-white/50 blur-[0.5px]" />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Stage ---------------------------------- */
export function StackHub({ text, photo, name }: { text: HubText; photo: string | null; name: string }) {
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
        <Core photo={photo} name={name} energized={!!current} />

        {nodes.map((n) => {
          const on = current === n.id;
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={active === n.id}
              aria-label={`${n.name}: ${text.nodes[n.id].description}`}
              onPointerEnter={() => select(n.id)}
              onPointerLeave={() => select(null)}
              onFocus={() => select(n.id)}
              onBlur={() => select(null)}
              onClick={() => select(n.id)}
              style={{ left: `${(n.x / VB_W) * 100}%`, top: `${(n.y / VB_H) * 100}%`, ["--node" as string]: n.color }}
              className={`group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border bg-zinc-950/80 py-1 pl-1 pr-1 backdrop-blur-md transition-all duration-200 sm:pr-3 ${
                on
                  ? "scale-105 border-[color:var(--node)] shadow-[0_0_24px_-4px_var(--node)]"
                  : "border-white/10 hover:border-white/25"
              } ${reduced ? "" : "float-node"}`}
            >
              <span
                className="grid h-6 w-6 place-items-center rounded-full font-mono text-[9px] font-semibold text-black sm:h-8 sm:w-8 sm:text-[10px]"
                style={{ background: n.color }}
              >
                {n.mono}
              </span>
              <span className="hidden whitespace-nowrap text-xs font-medium text-white sm:inline">{n.name}</span>
            </button>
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
