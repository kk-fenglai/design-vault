# Template Quality Gate (phase 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** No template in `template-inbox/` can become a draft unless it passes a scripted self-test, an independent review, and (live track) compare.js ≥ 98, all bound to the current files by a fingerprint.

**Architecture:** One CLI, `.claude/skills/site-to-template/scripts/gate.mjs`, owns every check and is the only writer of `verdict.json`. The maker runs it locally (`selftest --record`, `compare`, `shots`, `review`, `finalize`). The upload workflow runs the same CLI (`verify --ci`) in a step without secrets; `scripts/upload-template.mjs` refuses to write unless that step's report matches the current fingerprint.

**Tech Stack:** Node 24 ESM, `node:test`, playwright-core + Chrome/Chromium, axe-core, TypeScript 5 (strict), esbuild. All gate deps live in the skill's own `scripts/package.json`, so the gate does not depend on the site's pnpm install.

**Spec:** `docs/superpowers/specs/2026-12-20-template-quality-gate-design.md`

## Global Constraints

- Three widths for browser checks: 390, 1440, 1920.
- Review pass: total ≥ 20 of 25 and no item below 3; every deducted point names a screenshot and a location.
- Live track: compare.js score ≥ 98, no WARN in palette, font size, section count. Palette WARNs caused by recorded contrast fixes are excused and listed in `verdict.json`.
- Max 3 rounds; a failed third round sets `result: "paused"`; a fourth round is refused.
- Fingerprint covers `preview.html`, `preview.zip`, `App.tsx`/`App.html`, `prompt.md`, `cover.webp`, `meta.json` (those present).
- Upload checks never read secrets; the self-test step runs with no secret env.
- Workflow input `track` (`live`|`prompt`) must equal `verdict.track`; `exception` input lets a non-pass verdict through, and must also appear verbatim in the package README.
- External resource failures in CI retry twice before failing.
- Size limits are calibrated against existing `template-inbox/` packages (Task 7) before they are fixed in `gate/limits.mjs`.
- Machine has 3.7 GB RAM: one browser at a time, wrap host runs in `systemd-run --user --scope -q -p MemoryMax=1500M -p MemorySwapMax=256M -p CPUWeight=30`.

## Review Focus

- Package with `preview.zip` (assets in zip): checks must load the zip's `index.html`, not a stale `preview.html`. Test: zip fixture variant passes.
- Template whose source is `App.html` (19 old packages): check 9 must not crash; it renders App.html for console errors instead of tsc.
- README without a parsable 来源 line (prompt track, motionsites): domain check reports "no source domain" and passes rather than crashing. Test in static checks.
- Editing a file after review: verify must name which file changed. Test asserts the file name in the error.
- Fourth round attempt after a paused verdict: `selftest --record` exits non-zero and leaves verdict unchanged. Test in verdict tests.

---

### Task 1: Fingerprint and verdict model

**Files:**
- Create: `.claude/skills/site-to-template/scripts/gate/fingerprint.mjs`, `gate/verdict.mjs`
- Test: `scripts/test/verdict.test.mjs`

**Interfaces:**
- Produces: `fingerprint(dir) -> Promise<{ files: Record<string,string>, digest: string }>`; `readVerdict(dir)`, `writeVerdict(dir, v)`; `currentRound(v, digest) -> round` (opens a new round when digest differs from the last one; throws `GateError` past round 3 or when result is `paused`); `roundStatus(round, track) -> { complete, pass, missing[] }`; `finalize(v) -> v` (sets `result` to `pass`, `paused`, or `pending`); `verifyVerdict({ v, digest, files, track, exception }) -> string[]` (errors).
- Verdict shape: `{ version: 1, track, fingerprint: {files, digest}, rounds: [{ round, digest, startedAt, selfTest?, compare?, shots?, review? }], result, contrastAdjustments: [] }`.

- [ ] Tests: `fingerprint changes when any delivered file changes`, `new round opens only on new digest`, `fourth round is refused`, `paused after third failed round`, `verify names the changed file`, `verify rejects missing review`, `verify rejects live without compare ≥ 98`, `verify rejects track mismatch`, `exception allows non-pass`.
- [ ] Run, see fail; implement; run, see pass; commit.

### Task 2: Static checks (6 sizes, 10, 11, 2-in-files)

**Files:** Create `gate/static-checks.mjs`, `gate/limits.mjs`; Test `scripts/test/static.test.mjs`

**Interfaces:** `staticChecks(dir) -> Promise<CheckResult[]>`, `CheckResult = { id: number, name, pass, details: string[], metrics? }`; `sourceDomain(readme) -> string|null`; `webpSize(buf) -> {width,height}`.

- [ ] Tests on the good fixture (all pass) and mutations: bad category, status published, cover 4:3, domain in prompt.md, adjective in prompt.md, missing Acceptance check section, capture artefact file present, README without 来源 line.
- [ ] Implement; pass; commit.

### Task 3: Browser checks (1, 2, 3, 4, 5, 6 speed, 7, 12 hosts) and i18n (8)

**Files:** Create `gate/browser.mjs` (launch: `S2T_CHROME` path → channel chrome → bundled), `gate/browser-checks.mjs`; Modify `i18n-check.mjs` to use `browser.mjs` and export nothing else; Test `scripts/test/browser.test.mjs`.

**Interfaces:** `browserChecks(dir, { sourceDomain, ci, sourceUrl? }) -> Promise<CheckResult[]>` serving the package over a local HTTP server (so zip assets and relative paths work); reduced motion compares per-element visibility against a normal run.

- [ ] Tests: good fixture passes; `console-error`, `overflow`, `broken-image`, `reduced-motion-hides-content`, `request-to-source-domain` variants each fail exactly their check.
- [ ] Implement; pass; commit.

### Task 4: App source check (9)

**Files:** Create `gate/app-check.mjs`; Test in `scripts/test/app.test.mjs`.

**Interfaces:** `appCheck(dir) -> Promise<CheckResult>`: tsx → copy to temp dir, `tsc --strict --noEmit` with paths to the skill node_modules, then esbuild bundle + mount in browser, fail on pageerror/console error/empty root. html → open App.html and fail on console errors.

- [ ] Tests: good fixture passes; `type error` and `throws on render` variants fail.
- [ ] Implement; pass; commit.

### Task 5: CLI, compare/shots/review recording

**Files:** Create `scripts/gate.mjs`; Modify `compare.js` (`--json <out>`, `--contrast <adjustments.json>`); Test `scripts/test/cli.test.mjs`.

**Interfaces:** subcommands `selftest <dir> [--record] [--ci] [--source-url u]`, `compare <dir> [--contrast f] -- <compare.js args>`, `shots <dir> --out <dir>`, `review <dir> <review.json>`, `finalize <dir>`, `verify <dir> --track t [--exception r] [--report f]`.

- [ ] Tests: end to end on a temp copy of the good fixture with prompt track: selftest --record, shots, review, finalize → `pass`; verify passes; edit cover → verify fails naming cover.webp; delete review → fails; review with total 19 → round fails.
- [ ] Implement; pass; commit.

### Task 6: Upload workflow and upload script

**Files:** Modify `.github/workflows/upload-template.yml`, `scripts/upload-template.mjs`; Create `.github/workflows/template-gate-test.yml`.

- Workflow: inputs `track` (choice, required), `exception` (string). New step "Quality gate" without secrets: `npm ci` in skill scripts, `node gate.mjs verify … --ci --report $RUNNER_TEMP/gate.json`. Upload step passes `--gate-report`. Timeout 25 min.
- `upload-template.mjs`: requires `--gate-report` (except `--dry-run`), checks `pass`, same digest as files on disk, same dir.
- [ ] Test: `upload-template.mjs --gate-report` with mismatched digest exits non-zero before any env check (run locally, no secrets).
- [ ] Commit.

### Task 7: Calibrate limits

- [ ] Run `node gate.mjs measure` over every package (sizes for all; load time and page weight at 1440 on all with a browser, one at a time), write `docs/superpowers/specs/2026-12-20-gate-calibration.md` with distribution and chosen limits; set `gate/limits.mjs`; commit.

### Task 8: Skill documents

- [ ] `references/gate.md` (rounds, commands, what goes in verdict), `references/review-rubric.md` (layer 3 brief + rubric + output JSON), update SKILL.md (step 5/6, upload now via workflow), verify.md §7 and taste.md §3 (release by independent review), upload-guide.md (meta `i18nAllow`, verdict.json in package list). Commit, open PR.
