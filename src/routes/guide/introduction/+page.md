---
title: Introduction
description: Welcome to the official Aether documentation — learn how to run the Rust kernel with its embedded database and build sandboxed plugins.
---

Welcome to **Aether**, a plugin-driven business suite framework built around a Rust kernel, an embedded SurrealDB engine, and sandboxed plugins. Configure a local database `path` to run the engine inside the `aether` process; no separate database server is required.

Aether separates core infrastructure from business logic:

- The **kernel** manages authentication, multi-organization data isolation, scheduling, caching, storage, and audit logging.
- **Plugins** implement business applications in WebAssembly (Extism), Lua (Luau), or Rhai — without ever touching the database, filesystem, or network directly.
- **Pages** are declared by plugins in an XML DSL and rendered automatically by the SvelteKit web app.

## How this guide is organized

| Page | What you'll learn |
|---|---|
| [What is Aether?](/guide/what-is-aether/) | The motivation, design principles, and why teams choose Aether. |
| [Prerequisites](/guide/prerequisites/) | What you need before running Aether; the Extism CLI is only needed for WebAssembly plugin builds. |
| [Quick Start](/guide/quick-start/) | Configure the embedded database, initialize Aether, and start the server. |
| [Architecture & Kernel](/guide/architecture/overview/) | How the kernel, facets, bridges, and embedded database work together. |
| [Plugins & Capabilities](/guide/plugins/) | Sandboxed runtimes, capability enforcement, and the XML Page DSL. |

## Next step

If you're new to the project, start with [What is Aether?](/guide/what-is-aether/) or jump straight to [Quick Start](/guide/quick-start/).
