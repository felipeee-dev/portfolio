import { Fragment } from "react";
import { type Content, type Locale, localeMeta, locales, profile, tools } from "@/content/site";
import { ArrowRight, CheckIcon, HiringIcon, type HiringIconName, LinkedInIcon, ServiceIcon } from "./icons";
import { CountUp } from "./ui/motion";
import { StackHub, Starfield } from "./ui/stack-hub";
import { ParallaxOut, ScrollLitText, StackingCards } from "./ui/cinematic";
import { HeroTerminal, ScrambleText } from "./ui/hero-tech";
import { TrendChart } from "./ui/trend-chart";
import { Roadmap3D } from "./roadmap";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Manchas de luz suaves que flutuam devagar (substituem os degradês secos). */
export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="aurora-blob left-[4%] top-[2%] h-[520px] w-[520px]" style={{ ["--blob" as string]: "rgb(255 255 255 / 0.06)" }} />
      <div className="aurora-blob right-[2%] top-[18%] h-[620px] w-[620px] [animation-delay:-8s]" style={{ ["--blob" as string]: "rgb(255 255 255 / 0.045)" }} />
      <div className="aurora-blob left-[34%] top-[40%] h-[460px] w-[460px] [animation-delay:-16s]" style={{ ["--blob" as string]: "rgb(255 255 255 / 0.03)" }} />
    </div>
  );
}

/** Divide o título em palavras para revelá-las uma a uma. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i, all) => (
        <Fragment key={i}>
          <span className="word-mask">
            <span className="word text-gradient" style={{ ["--i" as string]: i }}>
              {w}
            </span>
          </span>
          {i < all.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl" data-reveal>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span className="beam-line h-px w-8 bg-accent/30" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
        <Words text={title} />
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

function LangSwitcher({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-center rounded-full border border-line p-0.5 font-mono text-[11px]">
      {locales.map((l) => (
        <a
          key={l}
          href={localeMeta[l].path}
          hrefLang={localeMeta[l].htmlLang}
          aria-current={l === locale ? "page" : undefined}
          className={`rounded-full px-2 py-1 transition-colors ${
            l === locale ? "bg-white/10 text-white" : "text-muted hover:text-white"
          }`}
        >
          {localeMeta[l].label}
        </a>
      ))}
    </div>
  );
}

export function Nav({ t, locale }: { t: Content; locale: Locale }) {
  const links = [
    { href: "#sobre-mim", label: t.nav.about },
    { href: "#servicos", label: t.nav.services },
    { href: "#projetos", label: t.nav.projects },
    { href: "#stack", label: t.nav.stack },
    { href: "#processo", label: t.nav.process },
  ];
  return (
    <>
    <header className="site-header hero-land fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-medium tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-line bg-white/5 font-mono text-xs">
            FS
          </span>
          <span className="hidden sm:inline">Felipe Silva</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitcher locale={locale} />
          <a
            href="#contato"
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-opacity hover:opacity-85 sm:inline-block"
          >
            {t.nav.cta}
          </a>
        </div>
      </Container>
    </header>
    <div aria-hidden className="h-[108px]" />
    </>
  );
}

function FlowVisual({ flow }: { flow: Content["flow"] }) {
  const subs = ["trigger", "workflow", "database", "notify"];
  const nodes = flow.nodes.map((label, i) => ({ label, sub: subs[i] }));
  const logs = flow.logs;
  return (
    <div className="card overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-muted">{flow.file}</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-zinc-200">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-zinc-200" /> {flow.status}
        </span>
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-4 sm:gap-0">
        {nodes.map((n, i) => (
          <div key={n.label} className="relative flex items-center sm:justify-center">
            <div className="relative z-10 w-full rounded-xl border border-line bg-panel px-3 py-3 sm:w-[85%]">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{n.sub}</p>
              <p className="mt-1 text-sm font-medium">{n.label}</p>
            </div>
            {i < nodes.length - 1 && (
              <svg className="absolute -right-[7.5%] top-1/2 hidden h-2 w-[15%] -translate-y-1/2 sm:block" aria-hidden>
                <line x1="0" y1="4" x2="100%" y2="4" stroke="#ffffff" strokeOpacity="0.6" className="flow-line" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-black/40 px-5 py-4 font-mono text-xs leading-6">
        {logs.map((l) => (
          <p key={l} className="flex items-center gap-2 text-muted">
            <CheckIcon className="h-3.5 w-3.5 text-zinc-200" />
            <span>{l}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/** Moldura de "interface": cantos e rótulos técnicos, no mesmo traço da intro. */
function HeroHud() {
  const corner = "absolute h-5 w-5 border-white/25";
  const label = "absolute font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-5 bottom-6 top-6 hidden sm:block lg:inset-x-10">
      <span className={`${corner} left-0 top-0 border-l border-t`} />
      <span className={`${corner} right-0 top-0 border-r border-t`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />
      <span className={`${label} left-8 top-[3px]`}>FS / Portfolio</span>
      <span className={`${label} right-8 top-[3px]`}>BR · UTC−3</span>
      <span className={`${label} bottom-[3px] left-8`}>No-code · Low-code · IA</span>
      <span className={`${label} bottom-[3px] right-8 flex items-center gap-2`}>
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-zinc-200" /> Online
      </span>
    </div>
  );
}

export function Hero({ t }: { t: Content }) {
  const hero = t.hero;
  return (
    <section id="inicio" className="hero-land relative isolate scroll-mt-28 overflow-hidden">
      <Starfield />
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <Aurora className="opacity-70" />
      <div aria-hidden className="hero-floor pointer-events-none absolute inset-x-0 bottom-0 h-[55%]">
        <div className="hero-floor-plane" />
      </div>
      <div className="scanline pointer-events-none absolute inset-x-0 top-0 h-40" aria-hidden />
      <HeroHud />
      <Container className="relative pb-12 pt-14 sm:pt-16">
        <ParallaxOut>
        <div className="mx-auto max-w-5xl text-center" data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-zinc-200" />
            {hero.badge}
          </span>
          <h1 className="text-gradient mt-6 pb-2 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            <ScrambleText text={hero.title[0]} />
            <br />
            <span className="text-shimmer">{hero.title[1]}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contato"
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black shadow-[0_0_30px_-6px_rgba(255,255,255,0.6)] transition-opacity hover:opacity-90"
            >
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-6 py-3 text-sm font-medium transition-colors hover:bg-white/[0.07]"
            >
              {hero.secondaryCta}
            </a>
          </div>
          <HeroTerminal lines={t.terminal} />
        </div>
        </ParallaxOut>
        <div className="-mx-[10%] mt-10 sm:mx-0 sm:mt-4" data-reveal style={{ ["--delay" as string]: "150ms" }}>
          <StackHub text={t.hub} />
        </div>
      </Container>
    </section>
  );
}

export function Stats({ t }: { t: Content }) {
  const stats = t.stats;
  return (
    <section className="border-y border-line">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ ["--delay" as string]: `${i * 90}ms` }}
              className={`px-2 py-8 sm:px-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                i > 0 ? "lg:border-l lg:border-line" : ""
              } ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-gradient text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">
                <CountUp value={s.value} />
              </dd>
              <dd className="mt-2 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function About({ t }: { t: Content }) {
  const a = t.about;
  return (
    <section id="sobre" className="relative scroll-mt-28 py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <SectionHeader eyebrow={a.eyebrow} title={a.title} />
          <p data-reveal className="text-base leading-relaxed text-muted sm:text-lg">
            {a.text}
          </p>
        </div>
        <div className="mt-16">
          <StackingCards items={a.skills} />
        </div>
      </Container>
    </section>
  );
}

export function Story({ t }: { t: Content }) {
  const st = t.story;
  return (
    <section id="sobre-mim" className="relative isolate scroll-mt-28 overflow-hidden py-24 sm:py-32">
      <Aurora className="opacity-50" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <SectionHeader eyebrow={st.eyebrow} title={st.title} />
            <div className="mt-8 space-y-5">
              {st.paragraphs.map((p, i) => (
                <p key={i} data-reveal style={{ ["--delay" as string]: `${120 + i * 100}ms` }} className="text-base leading-relaxed text-muted sm:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <ol data-reveal className="timeline relative self-end pl-8">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
            <span aria-hidden className="timeline-line absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-white via-white/60 to-accent" />
            {st.timeline.map((step, i) => (
              <li key={step.title} className="timeline-step relative pb-10 last:pb-0" style={{ ["--i" as string]: i }}>
                <span
                  aria-hidden
                  className={`absolute -left-8 top-1 grid h-[15px] w-[15px] place-items-center rounded-full border ${
                    i === st.timeline.length - 1 ? "border-accent bg-accent/20" : "border-white/30 bg-ink"
                  }`}
                >
                  <span className={`h-[5px] w-[5px] rounded-full ${i === st.timeline.length - 1 ? "pulse-dot bg-accent" : "bg-white/70"}`} />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{step.when}</p>
                <h3 className="mt-2 text-xl font-medium tracking-tight">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure data-reveal className="card mt-16 overflow-hidden rounded-3xl p-8 sm:p-12">
          <span aria-hidden className="pointer-events-none absolute -top-6 left-6 select-none font-serif text-[160px] leading-none text-white/[0.05]">
            &ldquo;
          </span>
          <figcaption className="relative font-mono text-xs uppercase tracking-[0.2em] text-muted">{st.remember.label}</figcaption>
          <blockquote className="text-gradient relative mt-5 max-w-4xl text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {st.remember.text}
          </blockquote>
        </figure>
      </Container>
    </section>
  );
}

function Medal({ n }: { n: string }) {
  return (
    <svg viewBox="0 0 120 156" className="h-full w-full" aria-hidden>
      <path d="M38 6h18l10 40H48z" fill="#18181b" stroke="#fff" strokeOpacity="0.25" />
      <path d="M82 6H64L54 46h18z" fill="#27272a" stroke="#fff" strokeOpacity="0.25" />
      <circle cx="60" cy="92" r="44" fill="#0b0b0d" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="60" cy="92" r="35" fill="none" stroke="#fff" strokeOpacity="0.18" strokeDasharray="2 4" className="medal-ring" />
      <path d="M60 64l7.6 15.4 17 2.5-12.3 12 2.9 16.9L60 102.8l-15.2 8 2.9-16.9-12.3-12 17-2.5z" fill="#fff" fillOpacity="0.08" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" />
      <text x="60" y="152" textAnchor="middle" className="fill-zinc-500 font-mono text-[10px] tracking-[0.2em]">
        #{n}
      </text>
    </svg>
  );
}

export function Awards({ t }: { t: Content }) {
  const a = t.awards;
  return (
    <section id="premios" className="relative isolate scroll-mt-28 overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <Container>
        <SectionHeader eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />
        <div data-reveal style={{ ["--delay" as string]: "150ms" }} className="award-border relative mt-14 rounded-3xl p-px">
          <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[linear-gradient(180deg,#101114,#08080a)]">
            <div aria-hidden className="award-sweep pointer-events-none absolute inset-0" />
            <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto]">
              <div className="flex items-end gap-4">
                {["01", "02"].map((n, i) => (
                  <div key={n} className={`medal h-36 w-28 sm:h-44 sm:w-36 ${i === 1 ? "translate-y-3" : ""}`} style={{ ["--i" as string]: i }}>
                    <Medal n={n} />
                  </div>
                ))}
              </div>
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> {a.badge} · {a.company}
                </p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{a.name}</h3>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {a.values.map((v) => (
                    <li key={v} className="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm">
                      <CheckIcon className="h-4 w-4 text-accent" />
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-gradient font-mono text-[96px] font-semibold leading-none tracking-tighter sm:text-[140px]" aria-label={a.count}>
                {a.count}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Roadmap({ t }: { t: Content }) {
  const r = t.roadmap;
  return (
    <section id="proximos-passos" className="relative isolate scroll-mt-28 overflow-hidden border-t border-line py-24 sm:py-32">
      <Aurora className="opacity-60" />
      <Container>
        <SectionHeader eyebrow={r.eyebrow} title={r.title} subtitle={r.subtitle} />
        <Roadmap3D steps={r.steps} />
      </Container>
    </section>
  );
}

export function Statement({ t }: { t: Content }) {
  return (
    <section id="manifesto" className="relative isolate scroll-mt-28 border-t border-line">
      <Aurora className="opacity-70" />
      <ScrollLitText eyebrow={t.statement.eyebrow} text={t.statement.text} />
    </section>
  );
}

export function Services({ t }: { t: Content }) {
  const services = t.services.items;
  return (
    <section id="servicos" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.title} data-reveal style={{ ["--delay" as string]: `${(i % 3) * 90}ms` }} className="card group rounded-2xl p-6">
              <div className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white/[0.04] text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg] group-hover:shadow-[0_0_20px_-4px_rgba(255,255,255,0.7)]">
                <ServiceIcon name={s.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Delivery({ t }: { t: Content }) {
  const d = t.delivery;
  const charts = [
    { key: "time", data: d.time, values: [94, 58, 40, 18], color: "#a1a1aa", arrow: "↓" },
    { key: "quality", data: d.quality, values: [42, 64, 78, 94], color: "#ffffff", arrow: "↑" },
  ];
  return (
    <section id="prazo" className="relative isolate scroll-mt-28 overflow-hidden border-t border-line py-24 sm:py-32">
      <Aurora className="opacity-40" />
      <Container>
        <SectionHeader eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {charts.map((c, i) => (
            <article key={c.key} data-reveal style={{ ["--delay" as string]: `${i * 120}ms` }} className="card trend-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{c.data.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{c.data.text}</p>
                </div>
                <span
                  className="flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs"
                  style={{ borderColor: `${c.color}55`, color: c.color, background: `${c.color}12` }}
                >
                  <span aria-hidden className="text-sm leading-none">{c.arrow}</span>
                  {c.data.badge}
                </span>
              </div>
              <div className="mt-8">
                <TrendChart
                  values={c.values}
                  steps={d.steps}
                  details={c.data.details}
                  color={c.color}
                  high={c.data.high}
                  low={c.data.low}
                  title={c.data.title}
                />
              </div>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">* {d.note}</p>
      </Container>
    </section>
  );
}

export function Projects({ t }: { t: Content }) {
  const projects = t.projects.items;
  return (
    <section id="projetos" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.title} data-reveal style={{ ["--delay" as string]: `${i * 90}ms` }} className={`card flex flex-col rounded-2xl p-6 ${i === 0 ? "lg:col-span-2 lg:p-8" : ""}`}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{p.tag}</p>
              <h3 className="mt-4 text-xl font-medium tracking-tight">{p.title}</h3>
              {p.role && (
                <p className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-3 py-1 text-xs font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  {p.role}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              <ul className={`mt-6 grid gap-2 ${i === 0 ? "sm:grid-cols-2 sm:gap-x-8" : ""}`}>
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                {p.stack.map((t) => (
                  <span key={t} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-muted">
                    {t}
                  </span>
                ))}
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group ml-auto inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {t.projects.visit}
                    <span className="sr-only"> ({p.link.replace("https://", "")})</span>
                    <ArrowRight className="h-4 w-4 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Stack({ t }: { t: Content }) {
  const capabilities = t.stack.capabilities;
  return (
    <section id="stack" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader eyebrow={t.stack.eyebrow} title={t.stack.title} subtitle={t.stack.subtitle} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <div key={c.title} data-reveal style={{ ["--delay" as string]: `${(i % 3) * 80}ms` }} className="bg-ink p-6 transition-colors hover:bg-white/[0.02]">
              <h3 className="font-medium">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 font-mono text-xs uppercase tracking-[0.2em] text-muted">{t.stack.toolsLabel}</p>
        <div className="marquee mt-5 overflow-hidden">
          <div className="marquee-track flex w-max gap-3">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className={`flex gap-3 ${copy === 1 ? "marquee-dup" : ""}`}>
                {tools.map((tool) => (
                  <li key={tool.name} className="card flex shrink-0 items-center gap-3 rounded-full py-2 pl-4 pr-3">
                    <span className="text-sm font-medium">{tool.name}</span>
                    <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-muted">
                      {t.stack.toolCategories[tool.category]}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Process({ t }: { t: Content }) {
  return (
    <section id="processo" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader eyebrow={t.process.eyebrow} title={t.process.title} />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((p, i) => (
            <li key={p.title} data-reveal style={{ ["--delay" as string]: `${i * 90}ms` }} className="card rounded-2xl p-6">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-10 max-w-4xl" data-reveal>
          <FlowVisual flow={t.flow} />
        </div>
      </Container>
    </section>
  );
}

const hiringIcons: HiringIconName[] = ["contract", "invoice", "calendar"];

export function Hiring({ t }: { t: Content }) {
  const h = t.hiring;
  return (
    <section id="contratacao" className="relative isolate scroll-mt-28 overflow-hidden border-t border-line py-24 sm:py-32">
      <Aurora className="opacity-60" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeader eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} />
            <div data-reveal style={{ ["--delay" as string]: "120ms" }} className="mt-10 flex items-center gap-5">
              <span className="text-gradient font-mono text-7xl font-semibold leading-none tracking-tighter sm:text-8xl">PJ</span>
              <span className="h-12 w-px bg-line" aria-hidden />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{h.badge}</span>
            </div>
          </div>
          <ul className="grid gap-4">
            {h.items.map((item, i) => (
              <li key={item.title} data-reveal style={{ ["--delay" as string]: `${i * 110}ms` }} className="card flex items-start gap-5 rounded-2xl p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/[0.07] text-accent">
                  <HiringIcon name={hiringIcons[i]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function Footer({ t }: { t: Content }) {
  return (
    <footer className="border-t border-line pb-28 pt-10 md:py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </p>
        <div className="flex items-center gap-5">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-white">
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
