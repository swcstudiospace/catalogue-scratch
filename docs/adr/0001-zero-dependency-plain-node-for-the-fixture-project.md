# Decision: zero-dependency plain Node for the fixture project

Status: Accepted
Date: 2026-12-08
Source: https://github.com/swcstudiospace/catalogue-scratch/pull/5

## Context

The fixture project needs a minimal setup surface for exercising catalogue actions. The PR proposes keeping the fixture on plain Node.js with zero dependencies, with tests run directly via `node fixture/test.js`, avoiding any build or install step.

## Decision

Keep the fixture project on plain Node.js with zero dependencies: no build step, no install step, tests run with `node fixture/test.js` directly.

Alternatives considered and rejected:

- Add a test framework — rejected: install weight for a fixture.
- Add a bundler — rejected: nothing to bundle.

## Consequences

Proofs exercise the catalogue actions with the smallest possible setup surface. Change scoped to README.md (1 file changed).

## Dissent

None recorded.
