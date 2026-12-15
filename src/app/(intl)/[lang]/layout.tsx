import type { Metadata } from "next";
import { buildMetadata, Document } from "@/components/document";
import type { Locale } from "@/content/site";
import "../../globals.css";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }, { lang: "fr" }];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  return buildMetadata(lang as Locale);
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Params }) {
  const { lang } = await params;
  return <Document locale={lang as Locale}>{children}</Document>;
}
