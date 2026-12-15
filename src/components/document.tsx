import { themeInitScript } from "@/lib/theme";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { getContent, type Locale, localeMeta, locales } from "@/content/site";

export function buildMetadata(locale: Locale): Metadata {
  const t = getContent(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, localeMeta[l].path])),
    },
    openGraph: { title: t.meta.title, description: t.meta.description, locale: localeMeta[locale].og, type: "website" },
  };
}

export function Document({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={localeMeta[locale].htmlLang} className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
