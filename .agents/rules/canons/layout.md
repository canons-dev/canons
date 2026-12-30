---
paths:
  - "AGENTS.md"
  - "**/AGENTS.md"
  - "CLAUDE.md"
  - ".agents/**"
  - ".claude/**"
  - ".codex/**"
  - "canons.json"
  - "canons.lock.json"
---

# Instruction layout (canons)

- **L1** The block in `AGENTS.md` and the files under `.agents/rules/canons/` stay identical to upstream so an upgrade can replace them whole: `canons update` generates them and `canons verify` rejects hand edits. Put project changes outside them, or propose them upstream.
- **L2** Rule frontmatter declares `paths` as a YAML block list using `*`, `?` and `**` (`**/` also matches zero directories); parentheses and brackets are literal. Empty or unparsable lists are errors. A rule without `paths` is global. An optional `anchors` list names code symbols the rule pins; `canons verify` fails when one no longer appears in the source directories, so the rule is updated together with a rename.
- **L3** Links inside a rule resolve from the rule's own directory (for example `../../doc/x.md`), not from the repository root.
- **L4** Clients read instructions only up to a limit: the root `AGENTS.md` stays within its byte budget (`npx canons verify`), and each root-to-directory chain of nested `AGENTS.md` files under 32 KiB in total, or Codex silently drops the rest. Make room by condensing or by moving reasons into docs, never by dropping a boundary. No `AGENTS.override.md` in the repository: Codex reads it instead of `AGENTS.md`.
- **L5** Client entry points are thin adapters, because copies and reversed links drift: `CLAUDE.md` holds only the import `@AGENTS.md`, `.claude/rules` and `.claude/skills` are relative symlinks, and a new client gets the same kind of adapter, never a copy of the content. Client configuration and permissions stay in each client's own directory; an allow-list for one client never authorizes another.
- **L6** Skills describe the capabilities they need in plain terms; anything client-specific (parameters, UI, delegation) needs a stated fallback, and required confirmations and verification stay mandatory.
- **L7** Each constraint sits where it loads whenever it applies: what must always hold in the root `AGENTS.md`, subsystem guards in path-scoped rules. Boundaries never move down, since lower tiers may not load.
- **L8** What a project adds here tells agents what to achieve and how anyone can tell, and leaves the method to them, so a stronger agent can do better than the author foresaw.
  - A goal describes how things are when the work is done, and where to see it: the diff, the docs or the reply.
  - Only a boundary forbids; it names an action the user decides. A fact is something an agent cannot guess.
  - Steps are in a skill, and a one-off request stays out.
  - A mistake is caught by a test or another automatic check first. If text is still needed, it sharpens the line it belongs to before adding one, and what it replaces is gone.
