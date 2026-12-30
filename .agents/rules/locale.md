---
paths:
  - "src/canon/**"
---

# Shipped rule content

- English under `src/canon/core/locales/en/` is the source of truth; every other locale mirrors its files, `paths`, ids and heading levels (`src/test/locales.test.ts`).
- Ids (`**G1**`, `**B1**`, `**F1**`, `**L1**`, `**V1**`) are stable and run 1..n per prefix; renumbering or tightening a boundary is a breaking change. State the semver level in the PR (see [CONTRIBUTING.md](../../.github/CONTRIBUTING.md)).
- In the block, a goal (G) has one line per result someone else can check, saying where to see it, and is worded as what is there, not as what is forbidden; a boundary (B) names the actions the user decides; a fact (F) is something an agent cannot guess. A new failure becomes a check first, then a sharper existing line; the block and the rule files stay under the limits their test sets. Try new wording on an agent before release (`npm run trials`). Reasons: [DESIGN.md](../../doc/DESIGN.md).
- Write for any repository: no product names, brands, internal tools or stack-specific advice in `core`.
