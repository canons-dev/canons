# Design

Why canons is shaped the way it is. The README says what it does; this file records the reasons, so a change can be weighed against them.

## Goal

Every coding agent in a repository, whichever client runs it, follows the same instructions, and those instructions stay true over time. Two things break that in practice: copies that drift apart between clients, and text that quietly stops matching the code. canons answers the first with one source and thin adapters, and the second with deterministic checks.

## How rule content is written: outcomes, not steps

Each item states the outcome it wants, then why, then — only when it helps — a method, marked as a reference ("for example"). An agent may use a better method; it may not lower the outcome or the criteria for meeting it.

**Why.** Agents keep getting more capable. A fixed procedure caps them at the method its author knew, and it hides the goal: an agent that only sees "run `git status`" cannot tell what to do when that command does not answer the real question. An agent that sees "never overwrite someone else's in-progress work" can pick the right check and notice the cases the step missed. Stating the goal also makes the text shorter, which matters under the byte budget.

Not everything in the canon is a method, though. Items fall into four kinds, and only the first is loosened by this style:

| Kind | Examples | How it is written | Why |
| --- | --- | --- | --- |
| Methods and formats | C3, C9, C10, C13, C14, C15 | Outcome and observable criteria; the method is an example | The method is a means; a stronger agent may find a better one |
| Authority boundaries | C8, C20, C21, V1, V2 | Hard, with who decides and why | They are about who decides, not about skill. A more capable, more proactive agent is more likely to overstep with good intentions, so these matter more as agents improve |
| Facts about the environment | L4, the Codex sandbox | Stated as facts | An agent cannot infer them; stating them adds information, not restriction |
| Arbitrary conventions | C17, C18 | A default with its purpose, overridable by the project | Taste and consistency cannot be derived from a goal; several agents sharing a repository need the same answer |

Two risks come with goal-only text, and the writing guards against both:

- **Drift between agents.** The more abstract a goal, the more Codex, Claude Code and Cursor diverge. Each outcome therefore comes with criteria someone else can observe ("the receiving agent can continue without coming back to ask"), not a bare aspiration.
- **Reasoned skipping.** A capable agent can talk itself out of a confirmation ("this is not really ambiguous"). Required confirmations and verification are written so their result is checkable (C11, C12), not left to the agent's own judgement.

## Fewer, sharper rules: goal, deliverable, acceptance criteria

The canon gives an agent the goal, what it must deliver and how anyone can tell it is done, then lets it work: by default it carries the task through to those criteria (C29), corrects its own failures and verifies the result (C15), instead of stopping to ask at every step.

**Why.** Many instruction-file rules are patches for weaker models' habits: reply formatting ("end with a summary and next steps", "use bullet points"), generic code-style lectures, "ask before every change" on work that has tests. On a stronger model they pin it to a worse default. A clear outcome with a concrete check beats a long procedure, and a model left without one either stops early or quietly delivers something else; hence "finish what you can and say what is missing" (C29).

What this keeps:

- **Boundaries stay hard.** Authority, security and data boundaries (C8, C20, C26–C28, V1–V4) are not habits; persistence never widens them (C29). Facts an agent cannot infer and formats something parses stay too.
- **A rule earns its place.** A new item must name a failure that agents actually show, and its outcome must be checkable. Remove rules one at a time and keep a removal only when the work stays as good.
- **Silence is not agreement.** An agent that notices a wrong premise or a clearly better option and complies anyway leaves the user to find out later, at a higher price. C10 asks it to speak up with evidence and an alternative; the decision stays with the user, so this widens no authority.
- **Asking is for genuine ambiguity.** Short of that, the agent takes the reasonable, reversible reading, states it and keeps going (C10). Pushback is weighed on its evidence, not obeyed or resisted by default (C29).

## Long-term cost first

Agents recommend the solution that costs least over the project's life (C10), and a change does not leave its own leftovers behind (C30).

**Why.** Agents tend to weigh options by the size of the diff, because that is the cost they can see. The rest falls on the project: a second code path kept "for now", a workaround without an owner, a migration that stops halfway. Each looks harmless in its own change, and the next agent copies it as the local convention.

What keeps this from turning into scope creep:

- **It raises the quality of the work asked for, not its size.** C30 covers what the change itself replaces or introduces; existing problems are pointed out and left to the user (C22).
- **The user still chooses.** A clearly more expensive long-term solution is presented next to the shortcut, not adopted silently (C10).
- **Compatibility is not a leftover to delete.** What C27 needs stays, recorded with why and until when, so someone can check it.

## A way in for people

Agents find docs by path and search; a person who owns the project needs the whole picture first. C5 therefore asks the README of a project with many docs to name the few sections that convey its past, present and future.

**Why.** Docs written change by change get deeper, not clearer: each is accurate, and together they give no one an overview. Asked for one, an agent tends to add another document, which repeats the others and goes stale first. Opening the existing docs with the overview keeps one source (C6).

- **Checkable.** Someone who reads only the sections the README names can say what went wrong before, how the system fits together and where it is going.
- **Kept current by the change that breaks it.** C15 already asks for affected docs to follow a change, but an agent updates the detailed doc next to the code and overlooks the overview a level above. A person reading only the overview has nothing to compare it with, so a stale one misleads silently. C5 therefore names these sections and the moment to check them.
- **Conditional.** A project whose docs can be read in one sitting needs none of this, so there is no template and no `verify` check; a check could only see that links exist, not that the overview is good.
- **Direction has an owner.** An agent can collect candidates from recorded decisions, but the order is a judgement about the business, so its draft is marked as one.

## Text states the outcome, checks enforce it

Wherever an outcome can be checked mechanically — one source, thin adapters, the byte budget, managed content left untouched, rule globs and links that resolve, anchors that still exist, skills in the shared format, scripts and paths that still exist — `canons verify` checks it. A heuristic check (sizes, nested references, stale names) is a warning, so a false positive never blocks; `--strict` lets a project make it a gate. The rule text then only needs the outcome and its reason; it does not need to describe the check. Checks stay deterministic (no network, no AI, no clock) so they give the same answer in every client and in CI.

## Other decisions

- **One source, thin entry points (C1).** Copies drift, and the drift is invisible until an agent acts on the stale copy. `CLAUDE.md` imports `AGENTS.md` (`@AGENTS.md`) instead of linking to it: Claude Code supports the import, a one-line file survives checkouts without symlink support, and nothing can be edited through it by mistake. The `.claude/rules` and `.claude/skills` directories stay symlinks, since Claude Code has no import for them.
- **Three tiers (C2).** Context is limited; a constraint lives where it is loaded exactly when it applies. Red lines stay in the root file because lower tiers are not guaranteed to load.
- **A query command instead of trusting native loading (C3).** Clients load path-scoped rules incompletely and differently; `canons scopes` gives every client the same answer.
- **A managed block with a lock.** The shared baseline must be replaceable as a whole on upgrade, so projects write outside it and `verify` rejects hand edits.
- **Stable ids.** Projects, rules and reviews cite items by id; renumbering silently breaks those references, so it is a breaking change.
- **Update notice without cost.** Agents run `scopes` on every task, which makes it the one place every repository in use can learn about a new version without adding files to it. The notice therefore only reads a local cache; a detached child refreshes it at most daily, and every failure is silent, so no conversation gets slower and no network problem reaches the user. `verify` stays offline so CI and pre-commit stay deterministic.
- **Upgrades need consent.** A new canons version changes the instructions agents follow, so it is a rule change: the notice only states a fact, C3 (reviewed repository text) says to ask the user, and the managed skill does the upgrade as its own change. Nothing upgrades or merges on its own.
