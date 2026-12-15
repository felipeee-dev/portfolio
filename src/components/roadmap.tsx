import type { Content } from "@/content/site";

// Mapa 3D dos próximos passos: um terreno em perspectiva, com curvas de
// nível, rio, bússola, escala e coordenadas. A trilha tracejada liga os
// marcadores (pinos de mapa) e os cards ficam "em pé" sobre cada ponto.
// No celular vira uma trilha vertical sobre um pedaço do mesmo mapa.

type Steps = Content["roadmap"]["steps"];

const TILT_X = 56;
const TILT_Z = -12;
const PLANE_W = 1000;
const PLANE_H = 600;
const NODES = [
  { x: 100, y: 480 },
  { x: 330, y: 300 },
  { x: 560, y: 480 },
  { x: 930, y: 230 },
];
const PATH = `M ${NODES[0].x} ${NODES[0].y} C 220 480, 220 300, ${NODES[1].x} ${NODES[1].y} S 450 480, ${NODES[2].x} ${NODES[2].y} S 820 230, ${NODES[3].x} ${NODES[3].y}`;

/* ------------------------- curvas de nível (fixas) ------------------------ */
// Gera um contorno fechado e suave, levemente irregular, em volta de (cx, cy).
function blob(cx: number, cy: number, rx: number, ry: number, seed: number) {
  const n = 14;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.13 * Math.sin(3 * a + seed) + 0.07 * Math.sin(5 * a + seed * 2.3);
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const f = (v: number) => v.toFixed(1);
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${f(c1[0])} ${f(c1[1])}, ${f(c2[0])} ${f(c2[1])}, ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + " Z";
}
function hill(cx: number, cy: number, rx: number, ry: number, seed: number, rings: number) {
  return Array.from({ length: rings }, (_, i) => {
    const s = 1 - i / rings;
    return blob(cx, cy, rx * s, ry * s, seed + i * 0.6);
  });
}
const HILLS = [
  ...hill(250, 150, 190, 120, 1, 6),
  ...hill(800, 420, 170, 130, 2.4, 6),
  ...hill(560, 110, 120, 70, 4.1, 4),
  ...hill(120, 560, 140, 70, 5.3, 3),
];
const RIVER = "M -20 250 C 120 230, 160 330, 260 360 S 420 420, 470 540 S 520 640, 560 660";
const COLS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

function Compass({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity="0.75">
      <circle r="34" fill="none" stroke="var(--fg)" strokeOpacity="0.25" />
      <circle r="26" fill="none" stroke="var(--fg)" strokeOpacity="0.12" strokeDasharray="2 4" />
      <path d="M 0 -30 L 6 0 L 0 30 L -6 0 Z" fill="var(--fg)" fillOpacity="0.18" stroke="var(--fg)" strokeOpacity="0.6" />
      <path d="M 0 -30 L 6 0 L -6 0 Z" fill="var(--fg)" />
      <path d="M -30 0 L 0 -5 L 30 0 L 0 5 Z" fill="none" stroke="var(--fg)" strokeOpacity="0.4" />
      <text y="-42" textAnchor="middle" fill="var(--fg)" fontSize="14" fontFamily="var(--font-geist-mono, monospace)">N</text>
    </g>
  );
}

function StepCard({ step, last }: { step: Steps[number]; last: boolean }) {
  return (
    <div className={`roadmap-card rounded-2xl border p-4 text-left ${last ? "border-white/40 bg-[var(--s1)]" : "border-white/12 bg-[var(--s1)]"}`}>
      <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${last ? "text-white" : "text-zinc-500"}`}>{step.tag}</p>
      <h3 className="mt-2 text-[15px] font-medium leading-snug tracking-tight text-white">{step.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{step.description}</p>
      {step.topics && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {step.topics.map((t) => (
            <li key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Pino de mapa em pé (gota) — o último vira bandeira de chegada.
function Pin({ goal, index }: { goal: boolean; index: number }) {
  if (goal) {
    return (
      <svg viewBox="0 0 40 56" className="h-14 w-10 overflow-visible" aria-hidden>
        <line x1="8" y1="4" x2="8" y2="54" stroke="var(--fg)" strokeWidth="2" />
        <path className="roadmap-flag" d="M 9 5 C 18 1, 24 11, 36 7 L 36 25 C 24 29, 18 19, 9 23 Z" fill="var(--fg)" />
        <path d="M 9 11 L 36 11 M 9 17 L 36 17" stroke="#000" strokeOpacity="0.15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 52" className="h-12 w-9 overflow-visible" aria-hidden>
      <path d="M 20 51 C 20 51, 3 31, 3 19 A 17 17 0 1 1 37 19 C 37 31, 20 51, 20 51 Z" fill="var(--s0)" stroke="var(--fg)" strokeWidth="1.8" />
      <circle cx="20" cy="19" r="9" fill="var(--fg)" fillOpacity={index === 0 ? 1 : 0.85} />
      <text x="20" y="22.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#000" fontFamily="var(--font-geist-mono, monospace)">
        {index === 0 ? "●" : index}
      </text>
    </svg>
  );
}

function MapLayer({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-fade`} cx="50%" cy="50%" r="60%">
          <stop offset="0.6" stopColor="var(--fg)" />
          <stop offset="1" stopColor="var(--fg)" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect x="-50" y="-50" width={PLANE_W + 100} height={PLANE_H + 100} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        {HILLS.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="var(--fg)" strokeOpacity={0.07 + (i % 6) * 0.018} strokeWidth="1" />
        ))}
        <path d={RIVER} fill="none" stroke="var(--fg)" strokeOpacity="0.06" strokeWidth="16" strokeLinecap="round" />
        <path d={RIVER} fill="none" stroke="var(--fg)" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="6 6" className="roadmap-river" />
      </g>
    </>
  );
}

export function Roadmap3D({ steps, here }: { steps: Steps; here: string }) {
  const last = NODES.length - 1;
  return (
    <>
      {/* Desktop e tablet: mapa 3D */}
      <div data-reveal className="roadmap relative mx-auto mt-10 hidden h-[740px] w-full max-w-5xl md:block" style={{ perspective: "1400px" }}>
        <div
          className="roadmap-plane absolute left-1/2 top-[64%]"
          style={{
            width: PLANE_W,
            height: PLANE_H,
            marginLeft: -PLANE_W / 2,
            marginTop: -PLANE_H / 2,
            transformStyle: "preserve-3d",
            ["--tilt" as string]: `rotateX(${TILT_X}deg) rotateZ(${TILT_Z}deg)`,
          }}
        >
          {/* papel do mapa: borda dupla, grade e cantos */}
          <div aria-hidden className="roadmap-paper absolute inset-0 rounded-[28px]" />
          <div aria-hidden className="roadmap-grid absolute inset-0 rounded-[28px]" />
          <svg viewBox={`0 0 ${PLANE_W} ${PLANE_H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <MapLayer id="rm-d" />

            {/* coordenadas nas bordas */}
            {COLS.map((c, i) => (
              <text key={c} x={50 + i * 100} y="-14" textAnchor="middle" fill="var(--fg)" fillOpacity="0.35" fontSize="13" fontFamily="var(--font-geist-mono, monospace)">
                {c}
              </text>
            ))}
            {[1, 2, 3, 4, 5, 6].map((r, i) => (
              <text key={r} x="-18" y={54 + i * 100} textAnchor="middle" fill="var(--fg)" fillOpacity="0.35" fontSize="13" fontFamily="var(--font-geist-mono, monospace)">
                {r}
              </text>
            ))}

            <Compass x={930} y={520} />
            {/* escala */}
            <g transform="translate(40 560)" opacity="0.6">
              <path d="M 0 0 H 160" stroke="var(--fg)" strokeWidth="1.5" />
              <path d="M 0 -5 V 5 M 80 -4 V 4 M 160 -5 V 5" stroke="var(--fg)" strokeWidth="1.5" />
              <rect x="0" y="-3" width="80" height="6" fill="var(--fg)" fillOpacity="0.5" />
            </g>

            {/* trilha */}
            <path d={PATH} fill="none" stroke="var(--fg)" strokeOpacity="0.08" strokeWidth="18" strokeLinecap="round" />
            <path d={PATH} fill="none" stroke="var(--fg)" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="roadmap-path" />
            <path d={PATH} fill="none" stroke="#000" strokeWidth="3" strokeDasharray="10 9" strokeLinecap="butt" className="roadmap-dash" />
            <circle r="6" fill="var(--fg)" className="roadmap-runner">
              <animateMotion path={PATH} dur="7s" repeatCount="indefinite" />
            </circle>

            {/* marcas no chão */}
            {NODES.map((n, i) => (
              <g key={i} className="roadmap-node">
                {/* clareira: a trilha para antes do marcador e não cruza o pino */}
                <circle cx={n.x} cy={n.y} r="30" fill="var(--s0)" />
                <circle cx={n.x} cy={n.y} r="30" fill="var(--fg)" fillOpacity="0.04" stroke="var(--fg)" strokeOpacity="0.12" />
                <circle cx={n.x} cy={n.y} r="16" fill="none" stroke="var(--fg)" strokeOpacity={i === last ? 0.9 : 0.45} strokeWidth="1.5" strokeDasharray={i === last ? undefined : "3 3"} />
                <path d={`M ${n.x - 6} ${n.y} H ${n.x + 6} M ${n.x} ${n.y - 6} V ${n.y + 6}`} stroke="var(--fg)" strokeOpacity="0.8" />
                <circle cx={n.x} cy={n.y} r="16" fill="none" stroke="var(--fg)" strokeOpacity="0.5" className="roadmap-ping" />
              </g>
            ))}
          </svg>

          {/* pinos + cards em pé sobre o plano */}
          {NODES.map((n, i) => (
            <div
              key={i}
              className="absolute h-0 w-0"
              style={{ left: n.x, top: n.y, transformStyle: "preserve-3d", transform: `rotateZ(${-TILT_Z}deg) rotateX(${-TILT_X}deg)` }}
            >
              <div className="roadmap-pin absolute bottom-0 left-0 flex w-[215px] -translate-x-1/2 flex-col items-center" style={{ ["--i" as string]: i }}>
                <StepCard step={steps[i]} last={i === last} />
                <span aria-hidden className="h-6 w-px bg-gradient-to-b from-white/50 to-white/20" />
                <div className="roadmap-bob relative flex flex-col items-center">
                  {i === 0 && (
                    <span className="absolute -left-2 top-2 -translate-x-full whitespace-nowrap rounded-full border border-white/20 bg-black/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white">
                      {here}
                    </span>
                  )}
                  <Pin goal={i === last} index={i} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Celular: trilha vertical sobre o mapa */}
      <div data-reveal className="roadmap-mobile relative mt-10 overflow-hidden rounded-3xl border border-white/10 px-4 py-6 md:hidden">
        <svg viewBox="0 0 400 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {hill(90, 140, 140, 110, 1, 5).map((d, i) => (
            <path key={`a${i}`} d={d} fill="none" stroke="var(--fg)" strokeOpacity={0.06 + i * 0.02} />
          ))}
          {hill(330, 620, 130, 150, 2.4, 5).map((d, i) => (
            <path key={`b${i}`} d={d} fill="none" stroke="var(--fg)" strokeOpacity={0.06 + i * 0.02} />
          ))}
          <path d="M 420 280 C 300 330, 330 420, 220 470 S 60 560, -20 620" fill="none" stroke="var(--fg)" strokeOpacity="0.06" strokeWidth="14" strokeLinecap="round" />
          <Compass x={350} y={60} />
        </svg>
        <ol className="relative space-y-5 pl-11">
          <span aria-hidden className="roadmap-mobile-trail absolute bottom-8 left-[17px] top-8 w-0 border-l-2 border-dashed border-white/40" />
          {steps.map((s, i) => (
            <li key={s.title} className="roadmap-pin relative" style={{ ["--i" as string]: i }}>
              <span aria-hidden className="absolute -left-11 top-1 grid w-9 place-items-center">
                <Pin goal={i === last} index={i} />
              </span>
              {i === 0 && (
                <span className="mb-2 inline-block rounded-full border border-white/20 bg-black/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white">{here}</span>
              )}
              <StepCard step={s} last={i === last} />
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
