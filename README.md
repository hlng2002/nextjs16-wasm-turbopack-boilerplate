# nextjs16-wasm-turbopack-boilerplate

> **Next.js 16 + Rust WASM + Turbopack — 零 webpack 黑客手段的运行时加载方案。**

你踩过这个坑吗？

```
Module parse failed: Unexpected character '\0'
You may need an appropriate loader to handle this .wasm file type.
```

或者这个？

```
config.experiments.asyncWebAssembly is not supported by Turbopack
```

这就是 Next.js 16 的现实：**Turbopack 不支持 `import .wasm`，webpack 的 `asyncWebAssembly` 实验特性也用不了。** 唯一靠谱的路：**运行时 fetch + WebAssembly.instantiateStreaming。**

这个仓库就是那条路。

---

## 架构

```
Rust (src/lib.rs)
  ↓ wasm-pack build --target web
WASM binary (public/wasm/*.wasm)
  ↓ fetch + WebAssembly.instantiateStreaming
React component (page.tsx)
```

没有 webpack loader，没有 bundler plugin，没有魔法。**Rust 编译成 WASM，扔到 `public/`，运行时加载，结束。**

---

## 快速开始

```bash
# 1. 装 wasm-pack（如果没装过）
curl https://rustwasm.github.io/wasm-pack/installer/init.sh -sSf | sh

# 2. 编译 Rust → WASM
./build-wasm.sh

# 3. 装 Next.js 依赖
cd nextjs-app && pnpm install

# 4. 跑起来
pnpm dev
```

打开 http://localhost:3000，点按钮，看到 `add(40, 2) = 42`，搞定。

---

## 为什么不用 `import .wasm`？

| 方案 | Next.js 16 + Turbopack | 问题 |
|------|------------------------|------|
| `import` .wasm | ❌ 不支持 | Turbopack 没有 WASM loader |
| webpack `asyncWebAssembly` | ❌ 不适用 | Turbopack 忽略 webpack config |
| `fetch` + `instantiateStreaming` | ✅ | **唯一靠谱的路** |

`WebAssembly.instantiateStreaming` 是流式编译——边下载边编译，零额外开销。

---

## 文件结构

```
├── src/lib.rs            # Rust 源码（add 函数示例）
├── Cargo.toml            # Rust crate 配置
├── build-wasm.sh         # 一键编译脚本
├── nextjs-app/
│   ├── next.config.ts    # 最简 Turbopack 配置
│   ├── src/
│   │   ├── lib/wasm.ts   # 运行时 WASM loader
│   │   └── app/
│   │       ├── layout.tsx
│   │       └── page.tsx  # 演示页面
│   └── package.json
└── README.md
```

---

## 核心：wasm.ts loader

```typescript
export async function initWasm(): Promise<WasmExports> {
  const response = await fetch("/wasm/nextjs_wasm_demo.wasm");
  const { instance } = await WebAssembly.instantiateStreaming(response, {});
  return instance.exports as unknown as WasmExports;
}
```

3 行代码。不需要 webpack plugin，不需要 next.config 黑魔法，不需要祈祷。

---

## 生产部署

`next.config.ts` 里的 `output: "standalone"` 确保 Docker 友好。WASM 文件走 `public/` 静态托管，CDN 缓存友好。

```dockerfile
# 你的 Dockerfile 里不需要任何 WASM 特殊处理
# .wasm 文件已经在 public/ 里，Next.js 自动服务
```

---

## 灵感来源

实战文章：[Next.js 16 WASM 零拷贝音频引擎 — 从 Rust 到 React 的全链路实录](https://diffserv.xyz/blog/wasm-audio-engine-zerocopy)

我们在生产环境用这个模式跑了一个 Rust 编写的实时音频处理 WASM 引擎，零拷贝通信，35KB 二进制，Turbopack 构建一次过。

---

## License

MIT — 拿去用，别客气。
