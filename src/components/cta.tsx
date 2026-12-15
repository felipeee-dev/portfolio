import { type Content, profile } from "@/content/site";
import { ArrowRight, WhatsAppIcon } from "./icons";
import { Aurora, Container } from "./sections";

/** Faixa discreta que leva de volta ao formulário de orçamento. */
export function CtaStrip({ t, index }: { t: Content; index: 0 | 1 | 2 }) {
  const s = t.ctas.strips[index];
  return (
    <div className="border-t border-line py-10 sm:py-12">
      <Container>
        <div
          data-reveal
          className="card flex flex-col items-start gap-5 rounded-2xl px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        >
          <p className="max-w-xl text-base font-medium leading-relaxed tracking-tight sm:text-lg">{s.text}</p>
          <a
            href="#contato"
            className="btn-brand group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
          >
            {s.button}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </div>
  );
}

/** Chamada final, acima do rodapé, com o botão em destaque. */
export function FinalCta({ t }: { t: Content }) {
  const f = t.ctas.final;
  return (
    <section className="relative isolate overflow-hidden border-t border-line py-28 sm:py-36">
      <Aurora />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      <Container className="relative text-center">
        <div data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">{f.eyebrow}</p>
          <h2 className="text-gradient mx-auto mt-5 max-w-3xl pb-1 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">{f.title}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{f.text}</p>
          <div className="relative mt-12 inline-block">
            <span aria-hidden className="cta-final-glow" />
            <a
              href="#contato"
              className="cta-final-btn btn-shine btn-brand group inline-flex items-center gap-3 rounded-full px-9 py-4 text-base font-semibold sm:px-11 sm:py-5 sm:text-lg"
            >
              <span aria-hidden className="cta-ring" />
              <span aria-hidden className="cta-ring" />
              {f.button}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <p className="mt-8 text-sm text-muted">
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-brand" />
              {f.alt}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
