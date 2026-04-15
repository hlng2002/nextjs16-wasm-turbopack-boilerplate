import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack is the default bundler in Next.js 15+.
  // It does NOT support `import .wasm` or webpack's asyncWebAssembly.
  // Instead, we load .wasm at runtime via fetch + WebAssembly.instantiateStreaming.
  turbopack: {},
  output: "standalone",
};

export default nextConfig;
