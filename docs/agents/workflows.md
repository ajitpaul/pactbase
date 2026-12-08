# Agent workflows

Use the same workflow regardless of coding assistant: discover instructions, identify acceptance criteria, inspect affected contracts, implement a minimal change, verify and report evidence. Claude skills live under .claude/skills; other assistants can read those same playbooks directly. Root AGENTS.md is the canonical shared instruction entry point. Cursor and Copilot adapters point to it rather than duplicating detailed policy.

For CI failures, inspect logs before editing. For architecture changes, write an ADR. For observable UI changes, update the relevant contract and tests. Never treat documentation alone as proof that a contract passes.
