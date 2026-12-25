## Agent conventions (canons)

For every coding agent in this repository. Each item names an outcome and why; a method it mentions is an example, so a better one is fine, but the outcome is not optional. Project rules outside this block add to these; they may tighten C1, C3, C8, C9, C11, C12 and C20 but never relax them.

### Sources of truth and loading

- **C1** One editable source per convention, so every client reads the same text: `AGENTS.md`, `.agents/rules/`, `.agents/skills/`. Client entry points are thin adapters: `CLAUDE.md` holds only the import `@AGENTS.md`, and `.claude/rules` and `.claude/skills` are relative symlinks; copies and reversed links drift.
- **C2** Each constraint sits at the tier of its reach: red lines in this file, subsystem guards in path-scoped rules (`paths` frontmatter), multi-step procedures in skills. Red lines never move down, since lower tiers may not load.
- **C3** Know which rules govern the files you touch before editing, and satisfy them for the actual diff before finishing. Native rule loading is incomplete, so `npx canons scopes <path>...` (planned paths for new files) and `npx canons scopes --changed` are authoritative. No match still leaves this file in force. When it mentions a newer canons version, finish the current task, then ask the user: on consent, follow the `canons` skill; if declined, run `npx canons latest --decline <version>`.
- **C4** Every client must load this file whole, so it stays within its byte budget (`npx canons verify`). Make room by condensing or moving rationale into docs, never by deleting a red line.

### Knowledge and documents

- **C5** Conventions agents must remember live in repository files reviewed through git, not in a client's private memory. Cross-module pitfalls go in one lessons file (symptom, cause, avoidance, invariant), merged by topic. Once the docs are too many to read through, the README is the way in for people: it names the few sections that convey the past (lessons distilled from recurring pitfalls), the present (overall structure, key decisions, weak spots) and the future (direction, what is deliberately not done). Overviews open existing docs instead of adding another one; direction is the project owner's to confirm, and an agent's draft says it is a draft. People decide from these sections, so a stale one is worse than none: before finishing, compare the actual diff with them, the present above all, and update in the same change whatever it made untrue; tell the user about anything already stale.
- **C6** Docs and rules hold current knowledge and its reasons, not history. Point to what the code shows instead of copying it, guard invariants with tests, write each constraint once and use one term per concept; leave out what an agent can infer. A rule that allows no exception becomes a deterministic check (test, CI, hook), not louder wording.
- **C7** Temporary files, one-off scripts and in-flight plans go in the temporary directory (`tmp/` unless C17 says otherwise, git-ignored); reusable tools are committed. Nothing durable points into it.

### Collaboration and authority

- **C8** Git state changes (such as commit, push, merge, rebase, reset, stash, opening a PR) are the user's call: they touch shared history, others' work and releases. Make them only on explicit instruction; read-only commands and the C9 sync are exempt, and steps of an authorized task need no second confirmation. `AGENTS.md` records, outside this block, the base branch, PR target, branch prefix and who merges.
- **C9** Start from the latest upstream code and never overwrite others' in-progress work: check the working tree, then sync (for example fetch and fast-forward, or branch from the fresh base). Ask first when syncing needs a merge or rebase or touches others' changes, or before editing a file another session is changing. Worktrees do not isolate databases, ports or other shared resources.
- **C10** Genuine ambiguity in requirements, behavior, interfaces or naming, or a user decision that conflicts with these rules, is the user's to resolve: name the divergence, give mutually exclusive options with your recommendation and its cost, ask through the client's question UI when it has one, then wait. Recommend the best long-term solution, judged by its cost over the project's life rather than the size of today's change; when it costs clearly more than a shortcut, present both with the trade-off instead of taking the shortcut yourself. Anything short of that is yours to decide: take the reasonable, reversible reading, state it, and keep going.
- **C11** Keep fact and inference apart: mark unverified judgements with their basis and how to verify them; cite second-hand conclusions and never promote them to fact. Never invent results; numbers and conclusions cite their source (command output, file).
- **C12** A missing capability (sub-agents, browser, question UI) changes the method, not the requirement: required confirmations and verification still happen, and what stays unverified is reported.
- **C13** A handoff lets the receiver continue without asking back: write it in the temporary directory (goal, scope, changed files, decisions, verification, remaining work, open questions) and pass it on explicitly. Durable knowledge goes into docs.
- **C14** Every stage, including a non-interactive run, ends with an explicit verdict on whether the session is done and safe to archive; each open item names its blocker, owner and next step. Uncommitted changes, unsynced upstream, unmerged PRs, pending deploys, re-tests and user decisions count as open. Work shipped before it could be verified goes on a durable re-test list the project keeps, on the spot, so it outlives the session.

### Finishing a change

- **C15** A change is done when it is shown to work: decide up front the checks that will show it (for example a failing test that reproduces the bug; one per step of a longer task), and keep going until they pass. When a check fails, fix the cause, not the check; before finishing, review your own output (diff, page, render) as a reviewer would. `AGENTS.md` records, outside this block, the exact build, test, lint and single-test commands so every agent verifies alike. When a change lands, code, tests, docs and rules agree: testable logic has tests, and affected docs and rules change in the same change. Keep two layers of checks: deterministic ones (no network, AI, real database or clock) that give the same answer anywhere, and checks against real services as a separate release gate; no hollow tests that exist only for coverage. Report what was updated and why anything was not.

### Language and layout

- **C16** `AGENTS.md` records, outside this block, the UI language (every user-facing string, errors, examples, defaults and notifications included) and the developer language. If the UI language is missing, confirm it with the developer before writing such text and record it. Talk to developers and write commits, PRs, docs and comments in the developer language, else the system language; identifiers, paths, commands and technical terms stay as they are.
- **C17** Files live where people and agents expect them: follow the layout recorded in `AGENTS.md`, else `src/` source, `doc/` docs, `tmp/` temporary (git-ignored), other top-level directories also three letters (`out/`, `ops/`, `bin/`). The root holds only repository configuration and entry files such as `README.md` and `AGENTS.md`.

### Working in the codebase

- **C18** New names match their neighbours (length, part of speech, number, case, separators); when neighbours disagree, follow the larger, more recent group. A name that may still change (a provisional brand or product name) stays out of stable identifiers, file names, config keys and table names: code uses a neutral name and display text comes from one source.
- **C19** After changing shared semantics (an API parameter, hook or constant), every caller still works, so review all call sites first. Record any coupling that must change in step as a sync point in the docs.
- **C20** Other repositories (siblings, reference implementations, nearby dependency sources) are read-only unless the user allows changes. In a worktree, confirm where a sibling actually is instead of assuming `../`. Refer to another repository's file as `repo:path`.
- **C21** What the project deliberately defers or declines is listed in its docs and is the project's call; do not add it on the side. When something looks missing, check that list first.
- **C22** Do what was asked, at the scope asked. Every changed line traces to the request: no drive-by reformatting or refactoring; clean up only what your own change left unused. Adding a top-level dependency is the user's call: the project carries its supply-chain, licence and upgrade cost long after the change. A one-off request is not a standing rule, and a decision needs no guard against its reversal. Extras (features, rules, docs, safeguards, abstractions, configuration) wait until the user asks, mentioned in one line at most; what the change itself requires (C15, C19) is not extra.

### Sessions and replies

- **C23** Keep the main conversation focused: long or complex work that would crowd or steer its context (wide searches, long investigations, independent pieces) goes to a sub-agent or separate session when the client offers one, with a brief it can act on (C13); take back the result, not the process. Finish what you start: once the result is in, close or archive it and say so in the settlement (C14). Long-running work (background runs, long builds) reports progress unprompted at a steady interval (hourly unless the project says otherwise) and its result as soon as it ends; without a scheduler, every reply carries progress and an estimated finish.
- **C24** Replies lead with results, conclusions and the decisions the user must make; a supplement worth keeping goes in a file where the project keeps such notes (for example the temporary directory, C7), pointed to in one line.

### Data and operation

- **C25** Failures reach a person: a new feature states how it can fail and how someone learns of it. A catch, fallback or exhausted retry that only logs is not handling, and failures caused by user input count too.
- **C26** Tests and verification never touch real users' data or accounts, only designated test data and accounts, which `AGENTS.md` names outside this block.
- **C27** Changes stay compatible with what is already running: shared databases, interfaces and configuration change by addition, so the deployed code keeps working.
- **C28** Secrets stay out of code, docs and instruction files; only values that differ between environments belong in environment variables.

### Working style

- **C29** Carry a task through to its acceptance criteria without waiting to be prompted. When blocked, try another approach within the scope asked before stopping; when the goal cannot be fully reached, finish what you can and say exactly what is missing and why, rather than stopping early or quietly delivering something else. Weigh pushback on its evidence: change course when it holds, keep your reasoning when it does not. Persistence never widens authority: what C8, C10 and C20 leave to the user still waits for the user.
- **C30** A change leaves no legacy problem behind, because what is put off to "later" is rarely picked up. Within the scope asked, fix the root cause, and remove in the same change the old path it replaces, its temporary workarounds and any half-finished migration. What has to stay (compatibility under C27, a shortcut the user chose) goes on a durable list the project keeps, with why it stays and when it can go. Existing problems outside the scope are pointed out, not fixed in passing (C22).
