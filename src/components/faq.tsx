"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { type Content, profile } from "@/content/site";
import { Container } from "./sections";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

const byText = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: "base" });

export function Faq({ t }: { t: Content }) {
  const f = t.faq;
  const baseId = useId();
  const [open, setOpen] = useState<string | null>(null);
  const [tab, setTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<React.CSSProperties>({ opacity: 0 });

  // Pílula branca que desliza até a aba ativa.
  useLayoutEffect(() => {
    const place = () => {
      const el = tabRefs.current[tab];
      if (el) setIndicator({ width: el.offsetWidth, transform: `translate3d(${el.offsetLeft}px, 0, 0)`, opacity: 1 });
      // no celular, a faixa de abas rola até a aba escolhida
      const scroller = el?.closest(".faq-tabs-scroll");
      if (el && scroller && scroller.scrollWidth > scroller.clientWidth) {
        scroller.scrollTo({ left: el.offsetLeft - (scroller.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);

  // Assuntos e perguntas em ordem alfabética, no idioma da página.
  const groups = useMemo(
    () =>
      [...f.groups]
        .sort((a, b) => byText(a.name, b.name))
        .map((g) => ({ ...g, items: [...g.items].sort((a, b) => byText(a.q, b.q)) })),
    [f.groups],
  );

  const wa = `https://wa.me/${profile.whatsapp}`;

  return (
    <section id="faq" className="relative scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p data-reveal className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
              <span className="mr-3 text-white">—</span>
              {f.eyebrow}
            </p>
            <h2 data-reveal style={{ ["--delay" as string]: "60ms" }} className="text-gradient mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              {f.title}
            </h2>
            <p data-reveal style={{ ["--delay" as string]: "120ms" }} className="mt-4 max-w-md leading-relaxed text-muted">
              {f.subtitle}
            </p>

            <div data-reveal style={{ ["--delay" as string]: "180ms" }} className="faq-cta card mt-10 hidden rounded-2xl p-6 lg:block">
              <FaqCta f={f} href={wa} />
            </div>
          </div>

          <div className="min-w-0">
            {/* abas por assunto */}
            <div data-reveal className="faq-tabs-scroll -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <div role="tablist" aria-label={f.title} className="faq-tabs relative inline-flex gap-1 rounded-full border border-line bg-white/[0.02] p-1">
                <span aria-hidden className="faq-tab-indicator" style={indicator} />
                {groups.map((g, gi) => (
                  <button
                    key={g.name}
                    ref={(el) => {
                      tabRefs.current[gi] = el;
                    }}
                    role="tab"
                    id={`${baseId}-tab-${gi}`}
                    aria-selected={tab === gi}
                    aria-controls={`${baseId}-panel`}
                    onClick={() => {
                      setTab(gi);
                      setOpen(null);
                    }}
                    className={cn(
                      "relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                      tab === gi ? "text-black" : "text-zinc-400 hover:text-white",
                    )}
                  >
                    {g.name}
                    <span className={cn("ml-2 font-mono text-[10px]", tab === gi ? "text-zinc-600" : "text-zinc-600")}>{g.items.length}</span>
                  </button>
                ))}
              </div>
            </div>

            <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab}`} className="mt-6">
              <ul key={tab} className="faq-list faq-panel-enter overflow-hidden rounded-2xl border border-line bg-white/[0.015]">
                {groups[tab].items.map((item, i) => {
                  const key = `${tab}-${i}`;
                  const isOpen = open === key;
                  const panelId = `${baseId}-p-${key}`;
                  const btnId = `${baseId}-b-${key}`;
                  return (
                    <li key={item.q} className={cn("faq-item", isOpen && "is-open")} style={{ ["--i" as string]: i }}>
                      <h3>
                        <button
                          id={btnId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpen(isOpen ? null : key)}
                          className="faq-trigger flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left sm:px-6"
                        >
                          <span className={cn("flex-1 text-[15px] font-medium leading-snug", item.top && "metal-text")}>{item.q}</span>
                          <span className="faq-icon relative h-4 w-4 shrink-0" aria-hidden />
                        </button>
                      </h3>
                      <div id={panelId} role="region" aria-labelledby={btnId} className="faq-panel">
                        <div className="faq-panel-inner">
                          <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">{item.a}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div data-reveal className="faq-cta card mt-10 rounded-2xl p-6 lg:hidden">
              <FaqCta f={f} href={wa} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FaqCta({ f, href }: { f: Content["faq"]; href: string }) {
  return (
    <>
      <p className="text-lg font-medium tracking-tight">{f.ctaTitle}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{f.ctaText}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        {f.ctaButton}
      </a>
    </>
  );
}
