---
title: Plugins & Capabilities
description: Write plugins in Rust, Python, Go, TypeScript, Lua, or Rhai with explicit capabilities and XML-defined pages.
---

In Aether, applications are delivered as **plugins**. Each plugin runs inside a sandbox and communicates with the kernel through a strict host-function boundary.

## Supported runtimes

- **WebAssembly (Extism)**: Write plugins in Rust, Python, Go, TypeScript, or any language that compiles to WASM.
- **Lua (Luau)** and **Rhai**: Lightweight embedded scripting runtimes for rapid extensions and business rules.
- **Cross-language calls**: Plugins can invoke each other across runtimes through the kernel.

## Capability declarations

A plugin has no ambient authority — it cannot open sockets, read arbitrary files, or query the database directly. Instead, its manifest declares the named capabilities it requires, such as:

- `db::query` — run organization-scoped SurrealDB queries
- `email::send` — send messages through configured communication bridges
- `storage::write` — persist objects via local disk or S3-compatible storage

The kernel checks these declarations on every host call before executing the operation.

## XML Page DSL

Plugin authors do not write frontend JavaScript or Svelte code. Instead, plugins ship **XML page definitions** that describe views, forms, lists, charts, and actions.

The SvelteKit frontend renders these XML definitions using its built-in `ui/*` component library, providing saved list views, column selection, themes, and multi-format data exports automatically.
