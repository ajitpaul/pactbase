# ADR 001: Routing and state ownership

Status: Accepted

Use code-based TanStack Router initially to avoid generated route files and make the route tree explicit. Use TanStack Query for remote cache state, Zustand for shared client preferences, React state for local interaction, and Zod at untrusted boundaries. Do not duplicate query data into Zustand. Keep domain schemas and tests colocated in features. Route modules compose features rather than own domain logic.
