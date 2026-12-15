import type { NextConfig } from "next";

// Exportação estática: gera a pasta `out/`, que pode ser hospedada em
// Cloudflare Pages, Netlify, Vercel ou qualquer hospedagem de arquivos.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
