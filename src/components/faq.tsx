"use client";

import { useId, useMemo, useState } from "react";
import { type Content, profile } from "@/content/site";
import { Container } from "./sections";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

const byText = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: "base" });

export function Faq({ t }: { t: Content }) {
  const f = t.faq;
  const baseId = useId();
  const [open, setOpen] = useState<string | null>(null);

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

          <div className="grid gap-10">
            {groups.map((g, gi) => (
              <div key={g.name} data-reveal style={{ ["--delay" as string]: `${gi * 80}ms` }}>
                <h3 className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                  <span className="text-zinc-600">{String(gi + 1).padStart(2, "0")}</span>
                  {g.name}
                  <span className="h-px flex-1 bg-line" aria-hidden />
                </h3>
                <ul className="faq-list overflow-hidden rounded-2xl border border-line bg-white/[0.015]">
                  {g.items.map((item, i) => {
                    const key = `${gi}-${i}`;
                    const isOpen = open === key;
                    const panelId = `${baseId}-p-${key}`;
                    const btnId = `${baseId}-b-${key}`;
                    return (
                      <li key={item.q} className={cn("faq-item", isOpen && "is-open")}>
                        <h4>
                          <button
                            id={btnId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpen(isOpen ? null : key)}
                            className="faq-trigger flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left sm:px-6"
                          >
                            <span className="flex-1 text-[15px] font-medium leading-snug">
                              {item.q}
                              {item.top && (
                                <span className="faq-top ml-2.5 inline-flex translate-y-[-1px] items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 align-middle font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200">
                                  {f.top}
                                  <span className="faq-fire" aria-hidden>
                                    🔥
                                  </span>
                                </span>
                              )}
                            </span>
                            <span className="faq-icon relative h-4 w-4 shrink-0" aria-hidden />
                          </button>
                        </h4>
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
            ))}

            <div data-reveal className="faq-cta card rounded-2xl p-6 lg:hidden">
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
