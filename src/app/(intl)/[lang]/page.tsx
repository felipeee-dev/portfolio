import { Home } from "@/components/home";
import type { Locale } from "@/content/site";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }, { lang: "fr" }];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <Home locale={lang as Locale} />;
}
