import { buildMetadata, Document } from "@/components/document";
import "../globals.css";

export const metadata = buildMetadata("pt");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document locale="pt">{children}</Document>;
}
