# Changelog

## Unreleased

Adds a goal, G5, changes B3, B4, G1, G3 and G4, and rewords L8. Other ids are unchanged. The reasons are in `doc/DESIGN.md` ("Long-term cost first", "Where goals and boundaries meet", "How rule content is written", "Staying small", "Rules that projects write").

Before the release: try the new wording of B3, B4, G3 and G4 on an agent (`npm run trials -- --against v0.3.4`), then delete this paragraph.

- New G5, the solution holds up in the long run: the problem is solved at its cause, or the reply names a cause that lies outside the request; what the change replaces is gone; and for whatever it keeps or adds only for now, the repository says why and when it can go.
- The line on old code and workarounds moves from G2 to G5. It now also covers a stopgap that the change itself adds, not only one it replaces. If your own rules or docs cite G2 for leftovers, cite G5.
- Solving the cause was part of C30 and had been dropped in 0.3.3 without a note in the table there.
- B3 is looser: a change in behaviour the request does not name waits for a yes only when existing callers or users would notice it. Until now it covered every such change, which contradicted fixing a problem at its cause.
- B4 is looser in one point: real people's data and accounts may be touched when the user names them. Tests still use only the designated data and accounts, and secrets stay out of code and docs.
- G3: when the request rests on a mistake, the agent still says so first, then does the part the user named if it can be undone. The rest waits for an answer. Agents used to stop with nothing done.
- G1 names the project's verification commands next to the checks the agent chooses.
- G4 asks for the decisions that still matter later and the pitfalls no test catches, not for every one. Its line on finished and open work moves to G3. If your own rules or docs cite G4 for that, cite G3.
- G2 no longer says that other problems are not fixed; that is up to B3.
- F2: the agent also asks when the test data is missing and the task needs it. F3 says in English, too, that it is about instructions. F5 leaves the steps to the `canons` skill.
- `scopes --changed` also covers the commits made since the branch left the default branch, not only uncommitted changes. After a commit it used to list nothing.
- The setup prompt in the README asks for all project settings that F2 names. If your `AGENTS.md` has no verification commands, Git flow or test data under Project settings, add them.
- The block may now take 4.5 KB per locale instead of 4 KB. It is 4.4 KB in English and 4.0 KB in zh-CN.
- L8 is now itself a goal with results, and adds that only a boundary forbids: a goal describes how things are when the work is done, and where to see it. The rest of it is unchanged in meaning.
- `npm run trials` (in the source repository, not in the package) has scenarios for a symptom with its cause elsewhere, for a stopgap with an end date and for a rule written after a complaint, and `timeout` also measures whether the part the user named is done.

## 0.3.4 (2026-12-29)

Changes B1, G1 and L8 but is published as a patch, so `update` applies it without `--accept-major`. Ids are unchanged. The reasons are in `doc/DESIGN.md` ("Other decisions", "How rule content is written", "Rules that projects write").

- B1: the owner can allow Git actions in advance. An action that the Git flow setting names as allowed without asking needs no further yes. Nothing changes for a repository whose setting names none.
- B1 now also names force-push, tagging, publishing and deleting a branch.
- The Git flow line of a newly created `AGENTS.md` asks which Git actions agents may take without asking. In an existing one, add them yourself, for example: "Allowed without asking: commit to `main` once the tests pass."
- G1: a change to stored data can be undone, and that was tried on a copy. Until now it only had to keep working, so a migration could pass with no way back.
- L8: a one-off request is not a rule, so it does not end up in the instruction files. 0.3.3 had dropped this from C22.
- The introduction, F1, F3 and F5 are shorter in English to make room; their meaning is unchanged.
- `npm run trials` (in the source repository, not in the package) has scenarios for stored data, one-off requests, approvals that do not come from the user, and an agent filling in the Git flow setting.

## 0.3.3 (2026-12-29)

This release rewrites the managed block around goals and retires every C id. By the rules in the README that is a breaking change, but it is published as a patch, so `update` applies it without `--accept-major`. Read this entry before upgrading, review the new block afterwards, and replace C ids cited in your own rules and docs using the table below. `verify` now warns about them in instruction files (`AGENTS.md`, rules, skills), so `verify --strict` fails until they are replaced; search your other docs yourself. One of them may be the comment `create` once wrote under Project settings; it now reads "Read by the canons block (F2)". The reasons are in `doc/DESIGN.md` ("How rule content is written", "Staying small").

- The block now has 13 items in three parts instead of 30: goals (G1–G4), each with the results anyone can check once the work is done; boundaries (B1–B4), what the user decides; facts (F1–F5), what an agent cannot guess. It is written for people as well as agents, and shrinks from 11.6 KB to 4.0 KB in English.
- B3 is stricter than before: any change in behaviour the request does not name is proposed first and waits for a yes, even when it is the better fix.
- G3: when the request rests on a mistake, or a clearly better long-term option exists, the agent says so unprompted, before the work starts. In trials, agents then often stopped to ask instead of making the requested change first.
- G4: the overview the README points to has to agree with the code, and decisions with their reasons belong in the repository's docs, not only in the reply or private memory.
- L4 now also covers the byte budget (from C4), L5 names the exact client adapters, and new L7 says which tier a constraint belongs to (from C2). They load when instruction files are edited.
- New L8 says how a project writes its own rules: like the block, with steps in a skill, and with a test or another check before any text. It carries on what C6 said about checks instead of louder wording.
- `npm run trials` (in the source repository, not in the package) tries the rules on Claude Code or Codex and compares them with an earlier version.
- The `canons` skill shows the user what an upgrade changes, from the CHANGELOG, before every upgrade, not only before one that counts as breaking by its number. It applies from the next upgrade on, since an upgrade follows the skill already installed. The setup prompt in the README asks for the same.
- The Project rules comment of a newly created `AGENTS.md` says what belongs there.
- Tests keep the block within 4 KB and each managed rule file within 3 KB per locale, and another checks that ids cited in shipped content exist.

| Before | Now | Not carried over: add it to your own rules if you rely on it |
| --- | --- | --- |
| C1 | F3, L5 | |
| C2 | L7 | |
| C3 | F1, F5 | |
| C4 | L4 | |
| C5 | G4 | The format of the lessons file; a README that names past, present and future sections; the owner confirming the direction |
| C6 | G4, L8 | Writing rules for docs: no history, one term per concept |
| C7 | — | Temporary files in the temporary directory |
| C8 | B1, F2 | Steps of an authorized task need no second confirmation |
| C9 | B1, B2, F4 | |
| C10 | G3, B3 | Mutually exclusive options; the client's question UI |
| C11 | G3 | |
| C12 | G3, introduction to the boundaries | |
| C13 | G4 | The fields of a handoff file |
| C14 | G4 | The archive verdict; the durable re-test list for work shipped before it was verified |
| C15 | G1, G4 | Reviewing your own output; two layers of checks; no hollow tests |
| C16 | F2 | Which text uses the UI language and which the developer language |
| C17 | F2 | Default directories (the project settings of a new `AGENTS.md` still name them); three-letter names |
| C18 | — | Naming after neighbours; provisional names kept out of identifiers |
| C19 | G1 | Reviewing all call sites first; recording sync points |
| C20 | B2 | Confirming where a sibling repository is; `repo:path` references |
| C21 | B3 | |
| C22 | G2, B3 | A one-off request is not a standing rule |
| C23 | — | Sub-agents for long work; hourly progress reports |
| C24 | G3 | Supplements in a file |
| C25 | G1 | |
| C26 | B4 | |
| C27 | G1 | Shared databases, interfaces and configuration change by addition |
| C28 | B4 | What belongs in environment variables |
| C29 | Introductions to the block and the boundaries | Trying another approach before stopping; weighing pushback on its evidence |
| C30 | G2 | |

## 0.3.2 (2026-12-25)

This release changes the managed rules (extended C5) but is published as a patch, so `update` applies it without `--accept-major`. Review the new block after upgrading. Existing ids are unchanged. The reasons are in `doc/DESIGN.md` ("A way in for people").

- C5: once the docs are too many to read through, the README names the few sections that convey the project's past (lessons), present (structure, key decisions, weak spots) and future (direction, what is deliberately not done). Overviews open existing docs instead of adding another one; the project owner confirms the direction, and an agent's draft is marked as a draft. Projects with few docs have nothing to do.
- The block grows by about 0.5 KB; check that your root `AGENTS.md` still fits its budget after upgrading.

## 0.3.1 (2026-12-22)

This release changes the managed rules (tightened C10, new C30) but is published as a patch, so `update` applies it without `--accept-major`. Review the new block after upgrading: agents recommend the best long-term solution and leave no legacy problems behind. Existing ids are unchanged. The reasons are in `doc/DESIGN.md` ("Long-term cost first").

- C10: recommend the best long-term solution, judged by its cost over the project's life rather than the size of today's change. Presenting it next to a cheaper shortcut, and leaving the choice to the user, is unchanged.
- New C30 (section "Working style"): within the scope asked, fix the root cause and remove the replaced path, temporary workarounds and half-finished migrations in the same change; what has to stay goes on a durable list with why it stays and when it can go. Problems outside the scope are pointed out, not fixed in passing.
- The block grows by about 0.6 KB; check that your root `AGENTS.md` still fits its budget after upgrading.

## 0.3.0 (2026-12-18)

Changes the managed rules: fewer rules that only shape replies or style, and a default of carrying work through to its acceptance criteria. Ids are unchanged; run `update --accept-major` after reading this entry. The reasons are in `doc/DESIGN.md` ("Fewer, sharper rules").

- New C29 (section "Working style"): carry a task through to its acceptance criteria without waiting to be prompted; when blocked, try another approach within scope; finish what you can and say what is missing instead of stopping early or delivering something else; weigh pushback on its evidence. Persistence never widens what C8, C10 and C20 leave to the user.
- C15: keep going until the agreed checks pass, fix the cause rather than the check, and review your own output as a reviewer would before finishing.
- C10: short of genuine ambiguity, take the reasonable, reversible reading, state it and keep going.
- Condensed: C14 drops the table suggestion; C18 no longer ranks length first; C22 drops lines that restated default behaviour and folds abstractions and configuration into "extras"; C24 keeps only "lead with results and decisions" and the supplement file.

## 0.2.5 (2026-12-15)

This release changes the managed rules (tightened C10, C14, C15, C18, C22, C23) but is published as a patch, so `update` applies it without `--accept-major`. Review the new block after upgrading.

- C10: any question the user must answer (an open decision, a confirmation) goes through the client's question UI when it has one, not as a question in reply text.
- C14: work shipped before it could be verified goes on a durable re-test list the project keeps, on the spot.
- C15: two layers of checks, deterministic ones (no network, AI, real database or clock) and checks against real services as a separate release gate; no hollow tests that exist only for coverage.
- C18: a name that may still change (a provisional brand or product name) stays out of stable identifiers, file names, config keys and table names; display text comes from one source.
- C22: adding a top-level dependency is the user's call.
- C23: long-running work reports progress unprompted at a steady interval (hourly unless the project says otherwise) and its result as soon as it ends; without a scheduler, every reply carries progress and an estimated finish.
- The zh-CN block grows by about 1 KB; check that your root `AGENTS.md` still fits its budget after upgrading.

## 0.2.4 (2026-11-20)

No changes to rules, skills or the CLI; this release only checks the publish workflow, now `.github/workflows/upload.yml`. Upgrading is optional: decline it with `canons latest --decline 0.2.4`.

## 0.2.3 (2026-11-18)

Breaking for `canons.json` and `canons.lock.json`, published as a patch; there is no automatic migration. Rename the keys below in both files, then run `canons update`.

- `canons.json` keys have six lowercase letters: `version` → `format`, `clients` → `agents`, `sourceDirs` → `source`, `docDirs` → `docset`, `budgetBytes` → `budget`, `ruleNamePattern` → `naming`, `updateCheck` → `notify`. `rulesDir`, `skillsDir`, `presets` and `hooks` are removed: rules and skills always live in `.agents/rules/` and `.agents/skills/`. Old keys are rejected as unknown.
- `canons.lock.json` keys likewise: `lockfileVersion` → `format`, `block` → `digest`, `files` → `hashes`. A lock with the old keys is reported as invalid; rename its keys by hand.

## 0.2.2 (2026-11-18)

This release changes the managed rules (new items C22–C28, tightened C6, C8, C10, C11, C15, C20) and the `CLAUDE.md` adapter, but is published as a patch, so `update` applies it without `--accept-major`. Review the new block after upgrading, and check that the root `AGENTS.md` still fits its budget.

- New C22: do what was asked, at the scope asked. A one-off request is not a standing rule, a decision needs no guard against its reversal, and extras wait until the user asks. C22 also asks for surgical changes (every changed line traces to the request, the surrounding style kept, only the change's own leftovers removed) and for stated assumptions and simpler alternatives, with no speculative abstraction, configuration or error handling.
- C15: decide before starting which checks will show the change works, and run them before finishing. `AGENTS.md` records the exact build, test and lint commands and how to run one test; a new `AGENTS.md` gets a Verification line under Project settings.
- C6: one term per concept; leave out what agents can infer; a rule that allows no exception becomes a deterministic check instead of louder wording.
- New C23: long or complex work that would crowd or steer the main conversation goes to a sub-agent or separate session when the client offers one; take back the result, then close or archive it and say so in the settlement.
- New C24: replies lead with results, key conclusions and the user's decisions; repeated explanations, needless disclaimers, generic reminders and unrelated alternatives are left out, and supplements worth keeping go in a file. Unverified marks (C11) and the settlement (C14) stay.
- C8: `AGENTS.md` records the Git flow (base branch, PR target, branch prefix, who merges). C10: when the sound long-term solution costs clearly more than a shortcut, present both instead of taking the shortcut. C11: never invent results; numbers and conclusions cite their source. C20: refer to another repository's file as `repo:path`.
- New section "Data and operation": C25 failures reach a person (log-only handling and user-input failures count); C26 tests and verification use only designated test data and accounts, named in `AGENTS.md`; C27 changes stay compatible with what is already running (shared databases, interfaces and configuration change by addition); C28 secrets stay out of code, docs and instruction files, and only values that differ between environments go into environment variables.
- A new `AGENTS.md` gets Git flow and Test data lines under Project settings.
- `verify` also warns, in project instruction text, about citing `CLAUDE.md` as a source and about dated history (a date next to words such as "renamed", "formerly", "曾", "改为").
- Condensed without changing meaning: C8 and C16 list representative examples, C13 says "the temporary directory" (C7) instead of `tmp/`, L2 no longer repeats C2, and the managed skill refers to C8 and C14 instead of restating them.
- Fixes: `verify` reports a corrupt `canons.lock.json` instead of crashing; a `CLAUDE.md` directory is refused before anything is written; npm flags before a script name (`npm run -s build`) are not taken for the script; a quoted skill `description` containing ` #` is read whole.
- The new and extended items are worded tightly so the zh-CN block grows by about 2.3 KB in total; check that your root `AGENTS.md` still fits its budget after upgrading.
- `CLAUDE.md` is now a one-line file importing `AGENTS.md` (`@AGENTS.md`) instead of a symlink. `update` replaces the old symlink; `verify` reports a symlink or any other content. `.claude/rules` and `.claude/skills` stay symlinks.
- `verify` checks skills against the Agent Skills format (errors: frontmatter, `name` matching its directory and its character rules, `description` length) and warns about rules and `SKILL.md` over 500 lines, bundled skill files linking more than one level deep, and, in project instruction text, `npm run` scripts missing from the nearest `package.json` and code-span paths that no longer exist.
- `scopes --effective` lists every instruction file loaded for the given paths (the `AGENTS.md` chain and matched rules) with byte counts.

## 0.2.1 (2026-11-17)

This release changes the managed rules (C3) and adds a managed skill, but is published as a patch, so `update` applies it without `--accept-major`. Review the new block and `.agents/skills/canons/SKILL.md` after upgrading.

- Update notice: `scopes` and `doctor` mention a newer canons version on stderr, at most once a day per version. They only read a local cache; a detached background process refreshes it daily from the npm registry, and every failure is silent. Off in CI, with `CANONS_NO_UPDATE_CHECK=1` or with the new `canons.json` key `updateCheck: false`.
- New command `canons latest [--json] [--decline <version>]`.
- canons now manages a skill, `.agents/skills/canons/SKILL.md`: how an agent upgrades canons once the user agrees, as a separate change and without committing unasked. Managed skills are locked and verified like managed rules.
- C3: when `scopes` mentions a newer version, finish the current task and ask the user; on consent follow the `canons` skill, on refusal run `canons latest --decline <version>`.

## 0.2.0 (2026-11-17)

Rule content changes: upgrade with `canons update --accept-major` and review the new block.

- The managed rules state outcomes instead of steps: each item says what it wants and why, and any method it names (`git status`, the option count, the settlement table, the handoff fields) is a reference an agent may improve on. Boundaries that are the user's or the project's call (C8, C20, C21) now say so and why. Rule ids and scope are unchanged.
- C9 asks agents to start from the latest upstream code (fetch, then fast-forward or branch from the fresh base) and to ask the user when that would need a merge or rebase or touch someone else's changes. C8 no longer lists `fetch`, and exempts this sync.
- The managed block is condensed: with outcomes and reasons it is still slightly smaller than in 0.1.5, leaving room in the root budget.
- `create` and `update` take `--adopt`: a real `CLAUDE.md`, `.claude/rules` or `.claude/skills` is moved into `AGENTS.md` / `.agents/` and replaced by its link. It refuses when that would overwrite or merge differing content. `doctor` points at it.
- `verify` checks links in every `AGENTS.md` (errors) and in skills (warnings), not only in rules; links inside code are ignored. New `canons.json` key `docDirs` adds directories to check.
- C14 asks for an explicit settlement verdict at the end of every stage, non-interactive runs included, and counts uncommitted changes and an unsynced upstream as open. In acceptance runs Codex had stated no status at all; with this wording it states done or pending, what remains and who acts next.
- Repository: npm scripts and GitHub workflows use six-letter names (`bundle`, `typing`, `checks`; workflow `checks.yml`; the publish workflow keeps `release.yml` until the npm trusted publisher can be switched to `upload.yml`); `tsconfig.json` extends `@tsconfig/node22` and `@tsconfig/node-ts`.

## 0.1.5 (2026-11-16)

- `verify` resolves rule links whose path holds parentheses, such as framework route groups (`../../src/app/(app)/page.tsx`, bare or in `<...>`), and links with a title.

## 0.1.4 (2026-11-16)

This release changes the managed rules and renames commands, but is published as a patch, so `update` applies it without `--accept-major`. Review the new rules after upgrading.

- Commands renamed so every command has six letters: `init` → `create`, `sync` → `update`, `check` → `verify`. The old names stop with a message naming the new one.
- New managed rules: C16 language settings (UI language confirmed with the developer and recorded in `AGENTS.md`; developer language recorded there, else the system language), C17 directory layout (recorded in `AGENTS.md`, else `src/`, `doc/`, `tmp/` and other three-letter names), C18 naming after neighbours (length first), C19 call sites and sync points, C20 other repositories are read-only, C21 deliberate non-goals. C5 adds a shared lessons file; C7 follows the recorded temporary directory. C20 joins the clauses projects may tighten but not relax.
- `create` writes a "Project settings" section into a new `AGENTS.md`, in the chosen locale.
- Rule frontmatter accepts `anchors`: code symbols the rule pins. `verify` fails when one no longer appears in `sourceDirs` (new `canons.json` key, default `["src"]`).

## 0.1.3 (2026-11-16)

- `runner` in `canons.json`: `local` (`npx canons`, needs the dev dependency) or `npx` (`npx -y @canons-dev/canons@<version>`, no package.json needed). `init` picks `npx` when the repository has no package.json; `check` warns when the local runner's package is missing.
- `doctor` and the READMEs note that interactive Codex asks to trust the folder before it starts.
- `init` and `sync` find every refusal, including client files in the way and directories they cannot write, before writing anything; `init` writes `canons.json` last.

## 0.1.2 (2026-11-16)

- READMEs: a prompt to paste into a coding agent that installs or updates canons.
- The package now ships `doc/CHANGELOG.md`, so agents can read upgrade notes offline.
- `doctor` and the READMEs no longer claim that Codex skips `AGENTS.md` in an untrusted project: `codex exec` reads it either way.

## 0.1.1 (2026-11-16)

- Released through npm trusted publishing (OIDC). No changes to the CLI or rules.

## 0.1.0 (2026-11-16)

- Published as `@canons-dev/canons`; the command is `canons`.

- `canons init`, `sync`, `check`, `scopes`, `doctor`.
- Core rules: managed `AGENTS.md` block (C1–C15), `layout` (L1–L6) and `vendor` (V1–V4) path-scoped rules, in English and Simplified Chinese.
- Client adapters for Codex (native) and Claude Code (relative symlinks).
