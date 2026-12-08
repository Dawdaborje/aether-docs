---
title: "Database"
description: "Aether embeds SurrealDB and can run without a separate database server, keeping kernel tables and organization records in separate databases."
section: architecture
status: stable
order: 130
---
Aether stores its application state in **SurrealDB**, whose engine is included in the `aether` binary. Set `[database] path = "data/db"` to keep the database on disk or `path = "memory"` for temporary storage; neither mode needs a separate database server. For high-traffic production systems, an external SurrealDB server is recommended so database resources can be managed and scaled separately from Aether; configure `host`, `port`, `user`, and `password` instead of `path`.

The database holds several namespaces and databases, which keeps kernel data and organization data apart.

## Core tables

These tables hold the application state. They always live in the core database, never in the organization's
database.

### Organization

The details of the installation's organization. (Several organizations in one installation are part of Aether
Enterprise.)

### Settings

Settings are stored as values, so new settings need no schema change. There are two tables:

- **Global settings** (`gl_settings`): settings for the whole installation, which the organization can override.
- **Organization settings** (`settings`): settings for the organization only.

## Where a plugin's records live

A plugin's records are in the organization's database unless its manifest says otherwise (`[data] isolation`): one
database per company (`co_<key>` in the organization's namespace), the platform's `shared` database for records every
organization shares, or the organization's database with an owner per record for personal data. See
[Data isolation](/guide/architecture/data_isolation/).

## Upgrading an older installation

Installations made before 0.2.0 kept everything in one namespace (`database.namespace`, by default `aether`): a `core`
database and one database per organization. Now the platform is the `core` namespace (`main` and `shared` databases)
and each organization has a namespace of its own with a `core` database. Move an old installation once:

```sh
aether --migrate-layout --layout-backup ./backup                 # --from-namespace <name> if it was not `aether`
aether --migrate-layout --finish --layout-backup ./backup        # later, once the new layout has been used
```

The first command exports every database to the backup folder, imports each into its new place and compares them
table by table; a failure removes what it created, and the old namespace is never changed. `--finish` removes the old
namespace.

Records of models kept per company that were made when a hidden `_scope` column said whose they were are moved the
same way, per organization:

```sh
aether --migrate-scopes --org acme --layout-backup ./backup --default-company main
aether --finish-scopes --org acme                                # later: removes the old rows
```

`--default-company` is the company that records belonging to none go to.
