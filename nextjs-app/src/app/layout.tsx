import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js 16 WASM + Turbopack Boilerplate",
  description:
    "Zero-dependency runtime WASM loader for Next.js 16 with Turbopack. Rust → WASM → React, no webpack hacks.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
