---
title: "Architecture Overview"
description: "How the SvelteKit frontend, the Rust kernel, the WebAssembly plugin host and SurrealDB fit together, with links to every architecture topic."
section: architecture
status: stable
order: 10
---
## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                   SvelteKit Frontend                 │
│   Dynamic renderer · Plugin UI · Theme tokens       │
└────────────────────────┬────────────────────────────┘
                         │ REST / SSE      
┌────────────────────────▼────────────────────────────┐
│                    Aether Kernel (Rust)              │
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Router  │  │  Facets  │  │   Bridge Registry │  │
│  │  (Axum)  │  │          │  │  Stripe · Paystack│  │
│  └────┬─────┘  └────┬─────┘  │  Mayan · Resend   │  │
│       │             │        └───────────────────┘  │
│  ┌────▼─────────────▼──────────────────────────┐    │
│  │              WASM Host (Extism)            │    │
│  │  Capability gating · Per-request instances  │    │
│  │  Kernel commands · Cross-plugin events       │    │
│  └────────────────────┬─────────────────────────┘   │
└───────────────────────┼─────────────────────────────┘
                        │
          ┌─────────────▼─────────────┐
          │        SurrealDB           │
          │  NS: aether               │
          │  DB: core  (kernel data)  │
          │  DB: org_* (tenant data)  │
          └───────────────────────────┘
```

## Topics

These pages document the kernel and the platform features plugins build on. What a single plugin or suite does (its models, roles, roadmap) is documented in that plugin's own `docs/` folder under `plugins/`.

| Doc | What it covers |
|---|---|
| [Mantle](/guide/architecture/mantle/) | Working-set cache engine: labels, heat, warm-set tiers, desk inspector |
| [System health](/guide/architecture/system_health/) | The desk page and API that show whether the database, scheduler, plugin runtime and cache are working |
| [Caching layer](/guide/architecture/cache/) | Plugin-facing `cache::*`, Moka / Redis backends |
| [Logging](/guide/architecture/logging/) | Process log level, stderr vs `[logging]` file under `app_dir`, CLI overrides |
| [Gaps roadmap](/guide/architecture/gaps_roadmap/) | Index and build order of the proposals below (proposal) |
| [History](/guide/architecture/history/) | Record versions, point-in-time reads, undo, restore, redaction, retention |
| [Uninstalling plugins](/guide/architecture/uninstall/) | Uninstall keeping data, orphaned data, purge with backup, `on_uninstall` |
| [Audit chain](/guide/architecture/audit_chain/) | Hash-chained, signed, verifiable audit trail |
| [API and webhooks](/guide/architecture/api_and_webhooks/) | API tokens, the record API with generated OpenAPI and outgoing webhooks and inbound hooks (built) |
| [Import and export](/guide/architecture/import_export/) | CSV and XLSX importer with dry run, upsert keys and undo; CSV and JSON export (built) |
| [Inbound mail](/guide/architecture/inbound_mail/) | Email into records and chatter (proposal) |
| [Auth hardening](/guide/architecture/auth_hardening/) | Second factor, passkeys, SAML, per-organization policy (proposal) |
| [Field encryption](/guide/architecture/field_encryption/) | Per-field encryption with customer-held keys (proposal) |
| [Sharing](/guide/architecture/sharing/) | Share a record with a person or link, with expiry (proposal) |
| [Automation](/guide/architecture/automation/) | Rules that act, assignment, repeats, approvals (proposal) |
| [Verification](/guide/architecture/verification/) | Static checks, previews on a copy, upgrade pre-flight (proposal) |
| [Print](/guide/architecture/print/) | Print templates and PDF (proposal) |
| [Views and reports](/guide/architecture/views_reports/) | Pivot, graph, gantt, map, tree; saved reports (proposal) |
| [Customization](/guide/architecture/customization/) | Per-organization overlays and sandboxed hooks (proposal) |
| [Federation](/guide/architecture/federation/) | Signed, consented exchange between organizations (proposal) |
| [Realtime](/guide/architecture/realtime/) | WebSocket with topics, presence and typing for chat-like apps |
| [Kernel improvements](/guide/architecture/kernel_improvements/) | Review of the kernel and the work to do, in build order (partly built) |
| [Theme breaking points](/guide/architecture/theme_gaps/) | Where theme plugins break today and the engine changes to fix them (proposal) |
| [Custom pages](/guide/architecture/custom_pages/) | Panes, live data and plugin layouts (partly built) |
| [Universal document viewer](/guide/architecture/document_viewer/) | One viewer for every file, plugin viewers in sandboxed JavaScript (partly built) |
| [Guided tours](/guide/architecture/guided_tours/) | Plugin-declared walkthroughs, with optional video steps, shown on first visit and remembered per person (proposal) |
| [Plugin author tutorial](/guide/architecture/plugin_tutorial/) | A build-it-yourself path from empty folder to a tested plugin (proposal) |
