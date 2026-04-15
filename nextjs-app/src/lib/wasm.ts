// Runtime WASM loader for Next.js 16 + Turbopack
//
// Turbopack cannot import .wasm files as JS modules.
// The only reliable path: fetch the .wasm from public/ at runtime,
// then instantiate with WebAssembly.instantiateStreaming.
//
// This file is the bridge between your Rust/WASM module and React.

const WASM_PATH = "/wasm/nextjs_wasm_demo.wasm";

let wasmInstance: WebAssembly.Instance | null = null;

// These match the exports from wasm-bindgen-generated code.
// Adapt to your own Rust crate's public functions.
export interface WasmExports {
  add(a: number, b: number): number;
  memory: WebAssembly.Memory;
}

/**
 * Initialize the WASM module. Call this once before using any WASM exports.
 *
 * The .wasm binary must exist at public/wasm/nextjs_wasm_demo.wasm
 * (built via `wasm-pack build --target web` from the Rust crate).
 */
export async function initWasm(): Promise<WasmExports> {
  if (wasmInstance) {
    return wasmInstance.exports as unknown as WasmExports;
  }

  const response = await fetch(WASM_PATH);
  if (!response.ok) {
    throw new Error(`Failed to fetch WASM at ${WASM_PATH}: ${response.status}`);
  }

  const { instance } = await WebAssembly.instantiateStreaming(response, {
    // Import object — matches what wasm-bindgen generates.
    // For simple crates this is empty; for wasm-bindgen crates
    // you may need to pass the `__wbindgen_*` imports here.
    env: {},
  });

  wasmInstance = instance;
  return instance.exports as unknown as WasmExports;
}
