"use client";

// Gráfico de tendência ilustrativo (sem números): uma série, linha de 2 px,
// marcadores de 8 px com anel da cor do fundo, grade recessiva e tooltip ao
// passar o mouse ou tocar. A linha se desenha quando entra na tela.

import { useId, useState } from "react";

type Props = {
  values: number[]; // 0 a 100, só a forma da curva
  steps: string[];
  details: string[];
  color: string;
  high: string;
  low: string;
  title: string;
};

const W = 420;
const H = 230;
const PAD = { l: 18, r: 18, t: 22, b: 40 };

export function TrendChart({ values, steps, details, color, high, low, title }: Props) {
  const id = useId().replace(/:/g, "");
  const [hover, setHover] = useState<number | null>(null);
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const pts = values.map((v, i) => ({
    x: PAD.l + (iw * i) / (values.length - 1),
    y: PAD.t + ih * (1 - v / 100),
  }));
  // curva suave (Catmull-Rom → Bézier)
  const line = pts.reduce((d, p, i, a) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const p0 = a[i - 2] ?? a[i - 1];
    const p1 = a[i - 1];
    const p3 = a[i + 1] ?? p;
    const c1 = { x: p1.x + (p.x - p0.x) / 6, y: p1.y + (p.y - p0.y) / 6 };
    const c2 = { x: p.x - (p3.x - p1.x) / 6, y: p.y - (p3.y - p1.y) / 6 };
    return `${d} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p.x} ${p.y}`;
  }, "");
  const area = `${line} L ${pts[pts.length - 1].x} ${PAD.t + ih} L ${pts[0].x} ${PAD.t + ih} Z`;
  const h = hover !== null ? pts[hover] : null;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="trend-chart h-auto w-full overflow-visible" role="img" aria-label={`${title}: ${steps.join(", ")}`}>
        <defs>
          <linearGradient id={`${id}-area`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.22" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* grade recessiva */}
        {[0, 0.5, 1].map((f) => (
          <line key={f} x1={PAD.l} x2={W - PAD.r} y1={PAD.t + ih * f} y2={PAD.t + ih * f} stroke="var(--fg)" strokeOpacity={f === 1 ? 0.14 : 0.06} strokeDasharray={f === 1 ? undefined : "3 5"} />
        ))}
        <text x={PAD.l} y={PAD.t - 8} className="fill-zinc-500 font-mono text-[10px] uppercase tracking-[0.15em]">
          {high}
        </text>
        <text x={PAD.l} y={PAD.t + ih - 6} className="fill-zinc-600 font-mono text-[10px] uppercase tracking-[0.15em]">
          {low}
        </text>

        <path d={area} fill={`url(#${id}-area)`} className="trend-area" />
        <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" pathLength={1} className="trend-line" />

        {h && <line x1={h.x} x2={h.x} y1={PAD.t} y2={PAD.t + ih} stroke="var(--fg)" strokeOpacity="0.25" strokeDasharray="2 3" />}

        {pts.map((p, i) => (
          <g key={i} className="trend-dot" style={{ ["--i" as string]: i }}>
            <circle cx={p.x} cy={p.y} r={hover === i ? 6 : 4} fill={color} stroke="var(--s0)" strokeWidth="2" style={{ transition: "r 150ms" }} />
            <text x={p.x} y={H - 14} textAnchor={i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle"} className="fill-zinc-400 text-[11px]">
              {steps[i]}
            </text>
          </g>
        ))}

        {/* áreas de toque maiores que os pontos */}
        {pts.map((p, i) => (
          <rect
            key={i}
            x={p.x - iw / (pts.length - 1) / 2}
            y={0}
            width={iw / (pts.length - 1)}
            height={H}
            fill="transparent"
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            onClick={() => setHover(i)}
          />
        ))}
      </svg>

      {h && hover !== null && (
        <div
          role="status"
          className="pointer-events-none absolute z-10 w-44 -translate-x-1/2 -translate-y-full rounded-lg border border-white/10 bg-zinc-950/95 px-3 py-2 text-xs shadow-xl"
          style={{
            left: `${Math.min(Math.max((h.x / W) * 100, 22), 78)}%`,
            top: `calc(${(h.y / H) * 100}% - 12px)`,
          }}
        >
          <p className="flex items-center gap-1.5 font-medium text-white">
            <span className="h-2 w-2 rounded-full" style={{ background: color }} />
            {steps[hover]}
          </p>
          <p className="mt-1 text-zinc-400">{details[hover]}</p>
        </div>
      )}
    </div>
  );
}
