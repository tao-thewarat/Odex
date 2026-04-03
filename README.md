# Odex

Odex is a CLI for Odoo addon development, focused on common daily tasks such as scanning addons, updating modules, and shortening repetitive Odoo commands into something easier to use.

The project is intentionally starting small with practical commands first, then expanding later into Docker helpers, logs, validation, and other development workflows.

## Goals

- Build a CLI for Odoo development tasks used every day
- Reduce the time spent typing long and repetitive Odoo commands
- Scan addons from `__manifest__.py`
- Support clear, flag-based module updates
- Provide a solid foundation for a broader Odoo developer helper tool

## Initial Scope

The first version of Odex focuses on two core commands:

1. `scan`
2. `update`

These two commands provide immediate day-to-day value and help validate the direction of the project as quickly as possible.

## Why Odex

- Short
- Easy to remember
- Sounds like a real developer tool
- Fits the Odoo + CLI use case well
- Professional enough to grow into a real product name

## Tech Stack

Odex is designed to start with a simple TypeScript stack using libraries that fit a small-to-medium CLI:

- `commander` for commands and options
- `execa` for running external commands
- `fast-glob` for scanning `__manifest__.py`
- `zod` for validating input and options
- `tsx` for running TypeScript during development without rebuilding every time

## Why Commander

For the first version, `commander` is a better fit than a larger framework like `oclif` because:

- The main need is parsing arguments and flags
- The tool primarily builds and runs Odoo commands
- The current scope is still small
- It is faster to start with and easier to maintain

If Odex grows significantly later, with many commands or a real plugin system, moving to `oclif` can be considered then.

## CLI Direction

Odex should prefer explicit flag-based commands instead of starting with interactive prompts so it is:

- Easy to repeat
- Easy to reuse in shell scripts
- Easy to integrate into CI/CD workflows

Example command style:

```bash
odex update sale_management --db dev
odex update sale_management,stock --db dev --config ./odoo.conf
odex update all --db dev --addons-path ./addons,./custom-addons
odex scan --root ./addons --root ./custom-addons
```

## Planned Commands

Commands that fit Odex well over time:

- `create module`
- `upgrade module`
- `scan addons`
- `find xpath`
- `tail logs`
- `docker exec`
- `validate config`

In short:

> Odex is an Odoo developer CLI that brings common development helpers into one tool.

## Roadmap

### Phase 1

- `scan`
- `update`

### Phase 2

- `update changed`
- `update all`
- `list`
- `validate`

### Phase 3

- `docker update`
- `logs`
- `xpath helper`
- `config preset`
- `project scaffold`

## Expected Project Structure

```text
src/
  index.ts
  commands/
    scan.ts
    update.ts
  lib/
    find-addons.ts
    run-odoo.ts
```

File responsibilities:

- `src/index.ts` CLI entry point and command registration
- `src/commands/scan.ts` addon scanning command
- `src/commands/update.ts` addon update command
- `src/lib/find-addons.ts` logic for finding `__manifest__.py`
- `src/lib/run-odoo.ts` logic for building and running Odoo commands

## Version 1 Behavior

### `scan`

Expected behavior:

- Accept multiple root paths
- Scan for `__manifest__.py`
- Print the list of discovered addons

Example:

```bash
odex scan --root ./addons --root ./custom-addons
```

### `update`

Expected behavior:

- Accept one or multiple module names
- Accept a database name
- Accept a config path
- Accept addons paths
- Run Odoo with `-u`
- Use `--stop-after-init` so the process exits after the update
- Support `--dry-run` to preview the command before executing it

Example:

```bash
odex update sale_management --db dev_db --dry-run
odex update sale_management,stock --db dev_db --config ./odoo.conf
```

## Starter Plan

The starter project should include at least:

- `package.json`
- `tsconfig.json`
- `src/index.ts`
- `src/commands/scan.ts`
- `src/commands/update.ts`

Starter principles:

- Use `Commander` for command handling
- Use `fast-glob` for addon discovery
- Use `execa` for running Odoo
- Use `zod` for input validation
- Use `tsx` during development

## Example Usage

```bash
odex scan --root ./addons --root ./custom-addons
odex update sale_management --db dev_db --dry-run
odex update sale_management,stock --db dev_db --config ./odoo.conf
```

## Future Ideas

Once the core commands are stable, Odex can expand into:

- `odex docker-update <module> -d <db> -s <service>`
- `odex update changed`
- `odex logs grep RPC_ERROR`
- `odex addon new <module_name>`
- `odex validate manifest`
- `odex xpath find "<expr>"`

## Summary

Odex is a TypeScript CLI for Odoo development, starting with practical commands like `scan` and `update`. It uses a simple `Commander + execa` foundation to get real value quickly, while leaving room to grow into a broader Odoo developer workflow tool over time.
