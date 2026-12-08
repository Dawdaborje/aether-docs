---
badge: v0.2.0
title: Aether
heroImage: /logo.svg
tagline: One aether binary serves the kernel, CLI, and documentation.
actions:
  - label: How it works
    type: primary
    to: '#how-a-plugin-call-works'
  - label: View on GitHub
    to: https://github.com/Dawdaborje/aether
    external: true
features:
  - title: Sandboxed Plugins
    description: Plugins run as WebAssembly (Extism), Lua (Luau), or Rhai, and can call each other across languages without touching the database, filesystem, or network directly.
  - title: Capability Enforcement
    description: Plugins declare the capabilities they need (db::query, email::send, storage::write). The Rust kernel checks them on every call.
  - title: XML Page DSL
    description: No frontend code for plugin authors. Pages are written in an XML DSL and rendered by the SvelteKit frontend.
  - title: Built-in Kernel Facets
    description: Core modules for auth, tenancy, scheduler, cache, audit log, storage, localization, and reports are built into the kernel.
  - title: Pluggable Bridges
    description: First-party integrations for Stripe, Paystack, Mayan EDMS, Resend, Africa's Talking, local disk, and S3-compatible storage.
  - title: Single Binary
    description: The server, CLI, and documentation site ship as one aether executable, with multi-tenancy available in Aether Enterprise.
---

<h2 id="how-a-plugin-call-works">How a plugin call works</h2>

```text
plugin calls Db.query()
  -> kernel checks the plugin's declared capabilities
  -> kernel scopes the query to the caller's organization
  -> kernel runs it against SurrealDB
  -> result returns to the plugin
```

## Architecture & Stack

| Layer | Technology |
|---|---|
| Kernel & CLI | Rust, Axum, Tokio |
| Plugin runtime | Extism (WASM), Lua, Rhai |
| Database | SurrealDB |
| Object storage | Garage (S3-compatible), local disk |
| Frontend | SvelteKit, TypeScript |

## Core Concepts

| Term | Meaning |
|---|---|
| **Kernel** | The Rust server and WebAssembly runtime. Handles plugin lifecycle, routing, capability enforcement, and database access. |
| **Plugin** | A unit of functionality written in Rust, Python, Go, TypeScript, or any language targeting WASM, as well as Lua or Rhai. |
| **Facet** | A core module built into the kernel (auth, tenancy, scheduler, cache, audit log) so plugins never reimplement them. |
| **Bridge** | A first-party integration with a third-party service, kept in `bridges/`. |
| **Capability** | A named permission a plugin must declare before the kernel lets it act. |
| **DSL** | The XML page definition language that plugins use to describe their UI. |
