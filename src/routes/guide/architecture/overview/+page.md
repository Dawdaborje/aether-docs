---
title: "Architecture Overview"
description: "How the SvelteKit frontend, the Rust kernel, the WebAssembly plugin host and embedded SurrealDB fit together, with links to every architecture topic."
section: architecture
status: stable
order: 10
---
![Aether Architecture Overview](/architecture-overview.svg)

## Topics

These pages document the kernel and the platform features plugins build on. What a single plugin or suite does (its models, roles, roadmap) is documented in that plugin's own `docs/` folder under `plugins/`.

| Doc | What it covers |
|---|---|
| [Mantle](/guide/architecture/mantle/) | Working-set cache engine: labels, heat, warm-set tiers, desk inspector |
| [System health](/guide/architecture/system_health/) | The desk page and API that show whether the database, scheduler, plugin runtime and cache are working |
| [Caching layer](/guide/architecture/cache/) | Plugin-facing `cache::*`, Moka / Redis backends |
| [Logging](/guide/architecture/logging/) | Process log level, stderr vs `[logging]` file under `app_dir`, CLI overrides |
| [Gaps roadmap](/guide/architecture/gaps_roadmap/) | Index of the gaps, what is built of each, and the build order of the rest |
| [Build plan](/guide/architecture/build_plan/) | The order in which the unbuilt proposals and gaps are implemented (proposal) |
| [Data isolation](/guide/architecture/data_isolation/) | Who a plugin's records belong to (organization, a company, one person, every organization), where each is stored and how calls, jobs and caches keep them apart |
| [History](/guide/architecture/history/) | Record versions, point-in-time reads, undo, restore, redaction, retention |
| [Uninstalling plugins](/guide/architecture/uninstall/) | Uninstall keeping data, orphaned data, purge with backup, `on_uninstall` |
| [Audit chain](/guide/architecture/audit_chain/) | Hash-chained, signed, verifiable audit trail |
| [API and webhooks](/guide/architecture/api_and_webhooks/) | API tokens, the record API with generated OpenAPI and outgoing webhooks and inbound hooks (built) |
| [Import and export](/guide/architecture/import_export/) | CSV and XLSX importer with dry run, upsert keys and undo; CSV and JSON export (built) |
| [Inbound mail](/guide/architecture/inbound_mail/) | Email into records and chatter (mostly built) |
| [Auth hardening](/guide/architecture/auth_hardening/) | Second factor, passkeys, SAML, per-organization policy (proposal) |
| [Field encryption](/guide/architecture/field_encryption/) | Per-field encryption with customer-held keys (proposal) |
| [Sharing](/guide/architecture/sharing/) | Share a record with a person or link, with expiry (proposal) |
| [Automation](/guide/architecture/automation/) | Rules that act, assignment, repeats, approvals (proposal) |
| [Verification](/guide/architecture/verification/) | Static checks, previews on a copy, upgrade pre-flight (proposal) |
| [Document generation](/guide/architecture/document_generation/) | One facet that renders Typst and Word templates to PDF and DOCX; HTML and CSS later (proposal) |
| [Print](/guide/architecture/print/) | Print buttons, batches, archiving and organization templates (proposal) |
| [Views and reports](/guide/architecture/views_reports/) | Pivot, graph, gantt, map, tree; saved reports (proposal) |
| [Customization](/guide/architecture/customization/) | Theme edits and saved views (built), per-organization overlays and sandboxed hooks (partly built) |
| [Federation](/guide/architecture/federation/) | Signed, consented exchange between organizations (proposal) |
| [Realtime](/guide/architecture/realtime/) | WebSocket with topics, presence and typing for chat-like apps |
| [Kernel improvements](/guide/architecture/kernel_improvements/) | Review of the kernel and the work to do, in build order (partly built) |
| [Custom pages](/guide/architecture/custom_pages/) | Panes, live data and plugin layouts (partly built) |
| [Universal document viewer](/guide/architecture/document_viewer/) | One viewer for every file, plugin viewers in sandboxed JavaScript (partly built) |
| [Guided tours](/guide/architecture/guided_tours/) | Plugin-declared walkthroughs, with optional video steps, shown on first visit and remembered per person (proposal) |
| [Manuals and glossary](/guide/architecture/manuals/) | End-user manuals and glossary terms tied to pages, a manual icon in every top bar, and a built-in /manuals page, gated by page access (built; author guide: [plugin/manuals.md](https://github.com/Dawdaborje/aether/blob/main/docs/plugin/manuals.md)) |
