# catalogue-scratch

Scratch surface for Muse Code Actions catalogue proofs (.github Upgrade Programme, P-SPE-15). Fixtures only; not a product repo.

## Proof fixtures

- `fixture/` — a zero-dependency Node fixture with a deliberate bug in
  `calc.js` (`add` mishandles negative operands); `node fixture/test.js`
  fails until the bug is fixed. Used by the Muse Bug Fix proof.
- `version.txt` + `CHANGELOG.md` — the Version-Law Enforcement fixture.

## Decision

The fixture project uses plain Node.js with zero dependencies, so proofs run with no install step.
