import type { Content } from "@/content/site";

// Mapa 3D dos próximos passos: um plano em perspectiva com a trilha e
// marcadores; os cards ficam "em pé" sobre cada ponto (a rotação do plano é
// desfeita neles). No celular vira uma trilha vertical.

const TILT_X = 58;
const TILT_Z = -10;
const PLANE_W = 1000;
const PLANE_H = 600;
const NODES = [
  { x: 90, y: 480 },
  { x: 360, y: 300 },
  { x: 620, y: 470 },
  { x: 920, y: 210 },
];
const PATH = `M ${NODES[0].x} ${NODES[0].y} C 220 480, 240 300, ${NODES[1].x} ${NODES[1].y} S 500 470, ${NODES[2].x} ${NODES[2].y} S 820 210, ${NODES[3].x} ${NODES[3].y}`;

function StepCard({ step, last }: { step: Content["roadmap"]["steps"][number]; last: boolean }) {
  return (
    <div className={`roadmap-card rounded-2xl border p-4 text-left ${last ? "border-white/40 bg-[#141417]" : "border-white/12 bg-[#0e0e11]"}`}>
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

export function Roadmap3D({ steps }: { steps: Content["roadmap"]["steps"] }) {
  return (
    <>
      {/* Desktop e tablet: mapa 3D */}
      <div data-reveal className="roadmap relative mx-auto mt-10 hidden h-[640px] w-full max-w-5xl md:block" style={{ perspective: "1400px" }}>
        <div
          className="roadmap-plane absolute left-1/2 top-[58%]"
          style={{
            width: PLANE_W,
            height: PLANE_H,
            marginLeft: -PLANE_W / 2,
            marginTop: -PLANE_H / 2,
            transformStyle: "preserve-3d",
            ["--tilt" as string]: `rotateX(${TILT_X}deg) rotateZ(${TILT_Z}deg)`,
          }}
        >
          <div aria-hidden className="roadmap-grid absolute inset-0 rounded-[40px] border border-white/10" />
          <svg viewBox={`0 0 ${PLANE_W} ${PLANE_H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <path d={PATH} fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="10" strokeLinecap="round" />
            <path d={PATH} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="roadmap-path" />
            <path d={PATH} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
            <circle r="6" fill="#fff" className="roadmap-runner">
              <animateMotion path={PATH} dur="6s" repeatCount="indefinite" />
            </circle>
            {NODES.map((n, i) => (
              <g key={i} className="roadmap-node" style={{ ["--i" as string]: i }}>
                <circle cx={n.x} cy={n.y} r="34" fill="none" stroke="#fff" strokeOpacity="0.12" />
                <circle cx={n.x} cy={n.y} r="20" fill="#0b0b0d" stroke="#fff" strokeOpacity={i === NODES.length - 1 ? 0.9 : 0.4} strokeWidth="1.5" />
                <circle cx={n.x} cy={n.y} r="6" fill="#fff" fillOpacity={i === NODES.length - 1 ? 1 : 0.75} />
                <circle cx={n.x} cy={n.y} r="20" fill="none" stroke="#fff" strokeOpacity="0.5" className="roadmap-ping" />
              </g>
            ))}
          </svg>

          {/* cards em pé sobre o plano */}
          {NODES.map((n, i) => (
            <div
              key={i}
              className="absolute h-0 w-0"
              style={{ left: n.x, top: n.y, transformStyle: "preserve-3d", transform: `rotateZ(${-TILT_Z}deg) rotateX(${-TILT_X}deg)` }}
            >
              <div className="roadmap-pin absolute bottom-0 left-0 flex w-[215px] -translate-x-1/2 flex-col items-center" style={{ ["--i" as string]: i }}>
                <StepCard step={steps[i]} last={i === steps.length - 1} />
                <span aria-hidden className="h-16 w-px bg-gradient-to-b from-white/50 to-white/0" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Celular: trilha vertical */}
      <ol data-reveal className="roadmap-mobile relative mt-10 space-y-4 pl-9 md:hidden">
        <span aria-hidden className="absolute bottom-6 left-[13px] top-6 w-px bg-gradient-to-b from-white/10 via-white/50 to-white" />
        {steps.map((s, i) => (
          <li key={s.title} className="roadmap-pin relative" style={{ ["--i" as string]: i }}>
            <span
              aria-hidden
              className={`absolute -left-9 top-5 grid h-[27px] w-[27px] place-items-center rounded-full border bg-ink ${i === steps.length - 1 ? "border-white" : "border-white/30"}`}
            >
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
            <StepCard step={s} last={i === steps.length - 1} />
          </li>
        ))}
      </ol>
    </>
  );
}
