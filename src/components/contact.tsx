"use client";

import { useState } from "react";
import { type Content, profile } from "@/content/site";
import { Aurora, Container } from "./sections";
import { FluidHover } from "./ui/cinematic";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "./icons";

const fieldClass =
  "w-full rounded-lg border border-line bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:border-accent/60 focus:bg-white/[0.05]";

export function Contact({ t }: { t: Content }) {
  const contact = t.contact;
  const f = contact.fields;
  const empty = {
    name: "",
    company: "",
    service: contact.serviceOptions[0],
    budget: contact.budgetOptions[0],
    message: "",
  };
  const [form, setForm] = useState(empty);

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Nada é salvo: os dados viram uma mensagem pronta no WhatsApp.
    const lines = [
      contact.wa.greeting,
      ``,
      `*${contact.wa.name}:* ${form.name.trim()}`,
      form.company.trim() ? `*${contact.wa.company}:* ${form.company.trim()}` : null,
      `*${contact.wa.service}:* ${form.service}`,
      `*${contact.wa.budget}:* ${form.budget}`,
      ``,
      `*${contact.wa.about}:*`,
      form.message.trim(),
    ].filter((l): l is string => l !== null);
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    // a mensagem já foi para o WhatsApp: o formulário volta limpo
    setForm(empty);
  }

  return (
    <section id="contato" className="relative isolate scroll-mt-28 overflow-hidden border-t border-line py-24 sm:py-32">
      <Aurora />
      <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{contact.eyebrow}</p>
          <h2 className="text-gradient mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{contact.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{contact.subtitle}</p>
          <p className="mt-4 text-sm text-zinc-500">{contact.languages}</p>
          <ul className="mt-10 space-y-3">
            <li>
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-4 rounded-xl px-4 py-3"
              >
                <WhatsAppIcon className="h-5 w-5 text-brand" />
                <span className="text-sm">{profile.whatsappLabel}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="card flex items-center gap-4 rounded-xl px-4 py-3">
                <MailIcon className="h-5 w-5 text-brand" />
                <span className="text-sm">{profile.email}</span>
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-4 rounded-xl px-4 py-3"
              >
                <LinkedInIcon className="h-5 w-5 text-brand" />
                <span className="text-sm">LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>

        <div data-reveal style={{ ["--delay" as string]: "120ms" }}>
          <FluidHover className="rounded-2xl">
        <form onSubmit={handleSubmit} className="card h-full space-y-4 rounded-2xl p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm text-muted">{f.name} *</span>
              <input required value={form.name} onChange={update("name")} className={fieldClass} placeholder={f.namePh} />
            </label>
            <label className="block space-y-2">
              <span className="text-sm text-muted">{f.company}</span>
              <input value={form.company} onChange={update("company")} className={fieldClass} placeholder={f.companyPh} />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm text-muted">{f.service}</span>
              <select value={form.service} onChange={update("service")} className={fieldClass}>
                {contact.serviceOptions.map((o) => (
                  <option key={o} className="bg-zinc-900">
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-2">
              <span className="text-sm text-muted">{f.budget}</span>
              <select value={form.budget} onChange={update("budget")} className={fieldClass}>
                {contact.budgetOptions.map((o) => (
                  <option key={o} className="bg-zinc-900">
                    {o}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block space-y-2">
            <span className="text-sm text-muted">{f.message} *</span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={update("message")}
              className={`${fieldClass} resize-none`}
              placeholder={f.messagePh}
            />
          </label>
          <button
            type="submit"
            className="btn-brand flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {contact.submit}
          </button>
          <p className="text-center text-xs text-zinc-500">{contact.privacy}</p>
        </form>
          </FluidHover>
        </div>
      </Container>
    </section>
  );
}
