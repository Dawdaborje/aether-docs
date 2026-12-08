---
badge:
  text: v0.2.0 — Rust Kernel + Sandboxed Plugins
  link: '#how-a-plugin-call-works'
title: Aether
description: Plugin-driven business software.
heroImage: /logo.svg
tagline: A Rust kernel runs sandboxed WASM, Lua, and Rhai plugins over an embedded SurrealDB database — with XML-described pages, capability enforcement, and a single binary.
actions:
  - label: Get Started
    type: primary
    to: /guide/introduction/
  - label: View on GitHub
    to: https://github.com/Dawdaborje/aether
    external: true
features:
  - title: Sandboxed Plugins
    tag: Runtime
    spotlight: true
    icon:
      type: svg
      value: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>'
    description: Plugins run as WebAssembly (Extism), Lua (Luau), or Rhai, and can call each other across languages without touching the database, filesystem, or network directly.
  - title: Capability Enforcement
    tag: Security
    spotlight: true
    icon:
      type: svg
      value: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
    description: Plugins declare the capabilities they need (db::query, email::send, storage::write). The Rust kernel checks them on every call.
  - title: XML Page DSL
    tag: UI DSL
    spotlight: true
    icon:
      type: svg
      value: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" x2="10" y1="4" y2="20"/></svg>'
    description: No frontend code for plugin authors. Pages are written in an XML DSL and rendered by the SvelteKit frontend.
  - title: Built-in Kernel Facets
    tag: Kernel
    icon:
      type: svg
      value: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>'
    description: Core modules for auth, tenancy, scheduler, cache, audit log, storage, localization, and reports are built into the kernel.
  - title: Pluggable Bridges
    tag: Integrations
    icon:
      type: svg
      value: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
    description: First-party integrations for Stripe, Paystack, Mayan EDMS, Resend, Africa's Talking, local disk, and S3-compatible storage.
  - title: Single Binary
    tag: Deployment
    icon:
      type: svg
      value: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
    description: The server, CLI, and documentation site ship as one aether executable, with multi-tenancy available in Aether Enterprise.
---

<script>
  import HomeSections from '../lib/HomeSections.svelte'
</script>

<HomeSections />
