# Architecture

Target stack: React, strict TypeScript, Vite, TanStack Router and Query, Zustand, Tailwind CSS, shadcn/ui, Zod, Vitest, Playwright, Biome and pnpm.

Routes compose features; features own domain behavior; shared UI must not import features. Server state belongs in Query, transient shared client state in Zustand, local state in React. Validate external data at boundaries. Avoid premature abstractions. These are intended conventions, not yet automated guarantees.
