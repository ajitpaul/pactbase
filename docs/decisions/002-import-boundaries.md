# ADR 002: Enforce import boundaries

Status: Accepted

Shared components, libraries and stores cannot import features, routes or the application entry component. Features cannot import routes or other features directly; compose them at the application or route layer. Use a TypeScript AST check for relative static imports, re-exports and literal dynamic imports. The checker does not yet resolve aliases, computed imports or transitive dependency graphs. Update enforcement when introducing aliases. Run pnpm check:architecture locally and in CI.
