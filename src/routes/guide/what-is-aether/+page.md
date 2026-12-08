---
title: What is Aether?
description: Understand Aether's capability-based plugin architecture, single-binary deployment, and core design goals.
---

**Aether** is a foundation for business software that companies can trust: a small Rust kernel that runs every plugin in a sandbox, checks every capability on every call, and keeps an audit trail that holds up when controls are examined.

Business applications are built as plugins on top of the kernel, so they can grow and evolve without weakening security or tenancy guarantees.

## Why teams choose Aether

- **Sandboxed plugins**: Plugins run as WebAssembly (Extism), Lua (Luau), or Rhai, and can call each other across languages. They never access the database, filesystem, or network directly.
- **Capability enforcement**: Every plugin declares the exact capabilities it needs (such as `db::query`, `email::send`, or `storage::write`). The kernel verifies those capabilities on every call.
- **No frontend code for plugin authors**: Plugins describe their screens in an XML DSL, and the SvelteKit frontend renders them with built-in tables, forms, charts, saved views, and data exports.
- **Single binary**: The server, CLI, and documentation site ship as one `aether` executable.
- **Pluggable storage and integrations**: Local disk and S3-compatible object storage (such as Garage) are supported out of the box, alongside optional first-party bridges for Stripe, Paystack, Mayan EDMS, Resend, Africa's Talking, and more.

## Origin & naming

The name **Aether** comes from the Greek *aither* — the pure upper sky: everything in the system passes through the kernel the way light passes through it.

Aether is released under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.
