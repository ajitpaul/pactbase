# Pactbase

Build with context. Ship with confidence.

An AI-native React starter template. Early development: routing, design tokens and executable contracts are planned.

## Start

Requires Node 22.12+ and pnpm 10.

```sh
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm build
```

Read [AGENTS.md](AGENTS.md), [ARCHITECTURE.md](ARCHITECTURE.md), [DESIGN.md](DESIGN.md) and [UI contracts](docs/contracts/README.md) before adding features.

## Initialize your project

Clone or copy this repository into your own project directory. From that directory run:

```sh
pnpm init:project my-project --dry-run
pnpm init:project my-project
pnpm install
pnpm check
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The initializer updates the package name, HTML title, starter heading and matching test. It refuses to rename an already initialized package. Framework attribution and agent documentation retain the Pactbase name intentionally. Review the diff before committing. This is an in-place initializer, not a published npm scaffolding CLI.
