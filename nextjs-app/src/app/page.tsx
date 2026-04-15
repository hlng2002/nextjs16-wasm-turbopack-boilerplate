"use client";

import { useState, useCallback } from "react";
import { initWasm, type WasmExports } from "@/lib/wasm";

export default function Home() {
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = useCallback(async () => {
    setLoading(true);
    try {
      const exports = await initWasm();
      const sum = exports.add(40, 2);
      setResult(sum);
    } catch (err) {
      console.error("WASM init failed:", err);
      setResult(-1);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "2rem" }}>
      <h1>Next.js 16 + WASM + Turbopack</h1>
      <p>
        This page calls a Rust function compiled to WASM, loaded at runtime via
        <code>fetch</code> + <code>WebAssembly.instantiateStreaming</code>.
      </p>

      <button onClick={handleAdd} disabled={loading}>
        {loading ? "Compiling WASM..." : "Run add(40, 2)"}
      </button>

      {result !== null && (
        <p>
          <strong>Result:</strong> {result}
        </p>
      )}

      <hr />
      <h2>Why this works</h2>
      <ul>
        <li>
          <strong>No webpack asyncWebAssembly hack</strong> — Turbopack doesn't
          need it
        </li>
        <li>
          <strong>No <code>import .wasm</code></strong> — runtime fetch from{" "}
          <code>public/wasm/</code>
        </li>
        <li>
          <strong>Streaming compilation</strong> —{" "}
          <code>WebAssembly.instantiateStreaming</code> compiles while
          downloading
        </li>
      </ul>
    </main>
  );
}
