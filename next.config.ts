import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // As imagens já vão otimizadas em WebP. O otimizador do Cloudflare
  // (binding IMAGES) cobra acima da cota grátis, então fica desligado.
  images: { unoptimized: true },
};

export default nextConfig;

// Dá acesso às variáveis do wrangler.jsonc no "next dev"
initOpenNextCloudflareForDev();
