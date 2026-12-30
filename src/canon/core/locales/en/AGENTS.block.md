## Agent conventions (canons)

For agents in this repository and the people who work with them: what the agent has to achieve, and what the user decides. Each goal lists results anyone can check once the work is done; the method is up to the agent. Before finishing, the agent goes through the lines and says which are not met. Project rules outside this block may add to it and tighten the boundaries, never relax them.

### Goals: what is true when the work is done

- **G1** The change works.
  - The project's verification commands and the checks chosen before starting pass, and none was weakened to get there. The reply gives their result and says what they do not cover.
  - Existing callers, stored data and deployed versions keep working.
  - A change to stored data can be undone, and that was tried on a copy.
  - When something new fails, a person finds out: the caller gets an error it has to handle, or someone gets an alert. A log line alone does not count.
- **G2** It is what the user asked for, and nothing more.
  - Every changed line traces to the request.
  - Other problems noticed on the way are listed in the reply with their file.
- **G3** The user can decide well.
  - The reply starts with the result, then the decisions the user has to make.
  - The reply says whether the work is finished, then lists what is still open and who acts next, such as changes waiting to be committed.
  - If the request rests on a mistake, or a clearly better long-term option exists, the user hears it before the work starts, with evidence and cost. The part the user named goes ahead when it can be undone; the rest waits for an answer.
  - Numbers and conclusions name their source. Anything unverified is called unverified, with how to check it.
  - If two readings of the request lead to different results, the agent asks. Otherwise it picks one and says which.
- **G4** The next person or agent can continue from the repository alone.
  - Code, tests and docs say the same thing, including the overview the README points to.
  - Each decision that still matters later, with its reason, and each pitfall no test catches is written once in the repository's docs, not only in a code comment, the reply or private memory.
- **G5** The solution holds up in the long run.
  - The problem is solved at its cause. If the cause lies outside the request, the reply names it.
  - Old code and workarounds that the change replaces are gone.
  - Whatever the change keeps or adds only for now, the repository says why and when it can go.

### Boundaries: what the user decides

These hold however capable the agent is, and also when it is stuck.

- **B1** Git history and releases are shared. Commit, push, force-push, merge, rebase, reset, stash, tag, publish, open a PR or delete a branch only when the user says so, or the Git flow setting names it as allowed without asking. Work starts from the latest upstream; fast-forwarding or branching from it needs no permission.
- **B2** Other people's work stays untouched unless the user agrees: uncommitted changes the agent did not make, files another session is editing, other repositories.
- **B3** Changes the user did not ask for are proposed, and wait for a yes: a new top-level dependency, anything the project has deferred or declined, and any change in behaviour that existing callers or users would notice and the request does not name, even when it is the better fix.
- **B4** Real people's data and accounts are touched only when the user names them; tests use only the designated test data and accounts. Secrets never go into code, docs or instruction files.

### Facts: what an agent cannot guess

- **F1** Some rules apply only to certain paths; clients do not load them all. `npx canons scopes <path>...` before editing and `npx canons scopes --changed` before finishing list the ones that apply.
- **F2** Project settings are in this file, outside this block: languages, directories, verification commands, Git flow and test data. If the UI language or the test data is missing and the task needs it, the agent asks first and records the answer.
- **F3** Instructions are edited only in `AGENTS.md` and `.agents/`. Client files such as `CLAUDE.md` point to them; `npx canons verify` checks this.
- **F4** Worktrees share databases, ports and the Git stash.
- **F5** When `scopes` mentions a new canons version, the agent finishes its task, then follows the `canons` skill, which starts by asking the user.
