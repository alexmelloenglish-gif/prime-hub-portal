# PRIME Dependencies Ledger

**Scope:** production dependency risk for PRIME Digital Hub / PRIME Learning Engine.  
**Owner:** engineering release process.  
**Update rule:** append one dated release record from the CI artifact; do not replace a measured result with an estimate.

## Critical runtime dependency inventory

| Package / subsystem | Runtime purpose | Release control |
|---|---|---|
| next | Next.js application runtime and API routes | Production audit + build + route smoke tests |
| react, react-dom | Rendering/runtime | Keep versions aligned; production audit + build |
| @prisma/client | Database access for pipeline, Teacher Authority and account relations | Prisma generate + disposable-Postgres migrations/witness |
| next-auth, @next-auth/prisma-adapter | Google sign-in/session and persisted role resolution | Auth contract tests; never treat a redirect as authenticated acceptance |
| google-auth-library | Google OAuth/API client used by Meet/Drive integrations | OAuth scope/token checks in controlled staging |
| @vercel/oidc | Vercel workload identity token integration | Verify Preview/Production trust boundaries |
| sharp | Server image processing | Production audit + deployment build |
| recharts | Dashboard chart rendering | Build and dashboard contract tests |

## Vulnerability record policy

The audit entry point is npm run audit:prime-engine, implemented by scripts/audit-prime-engine.mjs. It runs:

    npm audit --omit=dev --json

It writes both:
- artifacts/prime-engine-npm-audit.json — machine-readable release evidence;
- artifacts/prime-engine-npm-audit.md — reviewer-readable severity/package inventory.

The audit is production-only. Development/test dependency advisories are intentionally excluded from this particular gate and must not be represented as production findings. CI executes the gate for dependency-manifest/lockfile changes, pushes to main, manual dispatch, and every Monday at 09:00 America/Sao_Paulo.

### Historical baseline — 2026-11-05

The previous operational handoff recorded a full dependency-tree result of **35 advisories**: 1 low, 10 moderate, 21 high and 3 critical. That figure is a historical whole-tree snapshot, not a verified npm audit --omit=dev result, and does not identify affected packages in this ledger. It must not be copied into a production-only release count.

### Current release snapshot

| Field | Value |
|---|---|
| Measurement date | Pending first CI execution of audit:prime-engine |
| Exact commit | Pending |
| Production advisories | OPEN / NOT MEASURED |
| JSON artifact | artifacts/prime-engine-npm-audit.json |
| Markdown artifact | artifacts/prime-engine-npm-audit.md |
| Lockfile remediation | OPEN; no dependency version or lockfile change is included in this test/governance patch |

## Remediation / acceptance decisions

1. No vulnerability is accepted merely because it is transitive, non-exploited in a smoke test, or has no available fix.
2. Each accepted advisory must name the package, advisory URL, affected range, production exposure, mitigation, reviewer and expiry/revisit date.
3. Each correction must update package.json and package-lock.json together, then pass npm ci, npm run build, PRIME regression tests and a fresh production-only audit.
4. npm audit fix --force is prohibited as an unattended release action.
5. The CI audit is a release gate: any reported production advisory produces a non-zero exit code and remains OPEN until reviewed.

## Release update template

Append for every release:

    Date:
    Commit:
    CI workflow run:
    Critical / High / Moderate / Low / Total:
    Affected packages:
    Fix available:
    PRs / lockfile commits:
    Decision (FIXED / MITIGATED / ACCEPTED / OPEN):
    Reviewer and revisit date:
    Artifact:


### Measured production-only inventory — 2026-11-06

The first CI-only \`npm audit --omit=dev\` measured **27 affected production packages**. This is distinct from npm ci's full-tree 37-vulnerability message, which includes development dependencies.

| Severity | Count | Affected package names |
|---|---:|---|
| Critical | 3 | next, next-auth, websocket-driver |
| High | 13 | @fastify/busboy, @grpc/grpc-js, @vercel/cli-config, @vercel/oidc, fast-xml-builder, form-data, nanoid, node-forge, postcss, protobufjs, sharp, source-map-js, zod |
| Moderate | 10 | @google-cloud/firestore, @google-cloud/storage, @protobufjs/utf8, firebase-admin, gaxios, google-gax, postcss-selector-parser, retry-request, teeny-request, uuid |
| Low | 1 | @tootallnate/once |

**Decision:** OPEN — no advisory has been accepted or marked fixed. The CI audit workflow failed intentionally because the production dependency tree is not clean, and successfully uploaded the detailed JSON/Markdown artifact. Several available fixes require major versions (including next-auth, @vercel/oidc, firebase-admin and sharp); those require separate compatibility, build and regression work before lockfile changes are accepted.

The audit utility now also embeds the workflow's exact \`GITHUB_SHA\` in each generated report. The report embeds the exact checked-out SHA (`git rev-parse HEAD`), not the GitHub pull-request merge ref.


## 2026-12-28 — exact-head production audit read-back

**Tested commit:** `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`  
**Workflow:** PRIME Engine Dependency Audit #52364976340 — SUCCESS  
**Artifact:** `prime-engine-production-dependency-audit` #18079536490  
**Artifact SHA-256:** `3ccbc854097b151ee5da57e332008a81c6308ba6c3bb7e73a720a3afe838d8e0`

- Command: `npm audit --omit=dev --json`
- Scope: production dependencies only.
- npm exit code: `0`.
- Result: **0 total advisories** — 0 critical, 0 high, 0 moderate, 0 low.
- JSON and Markdown artifacts agree; both identify the exact tested commit.
- No package version, lockfile, dependency override or migration was changed.
- This current result supersedes the historical 27-advisory snapshot recorded for the November 2026 branch. The older result remains preserved as historical evidence and is not a current finding.
- No Production runtime, learner data, Neon/Firestore state or automation setting was modified by this read-only audit.


## 2027-01-01 — PR #111 current-main production audit closure

**Exact tested code SHA before this ledger-only append:** `97bcf5e4d8307e58861f744d2f9b213b3f5d42ea`  
**Base main:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`  
**Workflow:** PRIME Engine Dependency Audit run `53103465711` — SUCCESS  
**Artifact:** `prime-engine-production-dependency-audit`, ID `18387052454`, SHA-256 `ff89c1392021d892d9197d6db4b1a489bd4eec6eb979b55d7011543ea6949d1c`.

### Initial finding and remediation
- The first exact-main rebased candidate (`7581d86a94b5d4af7323846e84fe667445e48c2a`) failed the production-only audit with two LOW advisories: `@grpc/grpc-js` GHSA-f596-whhp-79r4 and `google-gax` transitively affected by the same package range.
- The failing package range included `@grpc/grpc-js@1.14.5`; the fix was available without a major migration. The branch was updated to `@grpc/grpc-js@1.14.6` in the existing override and lockfile, retaining current main's other package/lockfile state.
- This is a targeted security fix inside the existing #111 recovery branch, not an automatic npm audit fix workflow and not a main-branch dependency write.

### Final exact-head result
- `npm audit --omit=dev --json`: exit code 0; **0 production advisories** (0 critical, 0 high, 0 moderate, 0 low).
- `PRIME Engine Dependency Audit`: SUCCESS.
- `Dependency Audit Report`: SUCCESS.
- `audit-production-dependencies`: SUCCESS.
- `Read-only production dependency audit`: SUCCESS.
- The same exact-head GitHub run also completed Golden Runtime Witness, Coordination Runtime Witness and Student Dashboard Contract successfully; Vercel Preview Comments succeeded. No Preview deployment/served SHA is claimed by that Vercel comment check.
- `npm ci` emitted 7 vulnerabilities across the full install (6 moderate, 1 high), which includes development dependencies. This must not be reported as a production dependency finding or as a clean full dependency tree; the production-only `--omit=dev` result is zero.
- No migration, Production/Neon write, deployment, learner-data mutation or unfreeze was performed.

**Status boundary:** the production dependency audit portion of REC-02/#111 is CI_VERIFIED on the code SHA above. The later ledger commit changes the PR head and therefore requires its own exact-head checks before this PR can be considered fully CI_VERIFIED. Human review and merge remain pending; no bypass used.


## 2027-01-01 — PR #111 LEDGER-HEAD AUDIT RE-READ

**Exact PR head:** `5d15f89555c0cbdeef09df7442bd8b34e4792d80`  
**Base main:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`  
**Workflow:** PRIME Engine Dependency Audit `53104196434` — SUCCESS  
**Artifact:** `prime-engine-production-dependency-audit`, ID `18387866229`, digest `sha256:2b766aee5bdcf63d4daab26c927fc32c63dfe5cbcf5f5e56b4c052c1d7c64922`.

- Re-read the production-only audit on the same exact head that contains this ledger's current audit history.
- `npm audit --omit=dev --json`: exit code 0; **0 production advisories** (0 critical, 0 high, 0 moderate, 0 low).
- Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness and Dependency Audit Report all SUCCESS on the same exact head.
- `npm ci` continues to report development-inclusive advisories (7 total: 6 moderate, 1 high). This is explicitly outside the production-only audit gate; do not state the entire install tree is vulnerability-free.
- The initial `@grpc/grpc-js@1.14.5` low advisory was corrected to 1.14.6 in both override and lockfile before this measured run.
- No migration, Production/Neon write, deployment, learner-data write or pipeline unfreeze occurred.

**Status boundary:** PR #111's exact head at the time of this entry is CI_VERIFIED for its defined GitHub Actions and production-only dependency gate. This appended ledger entry itself creates a newer commit and therefore invalidates this SHA's checks for the new head; re-run all required exact-head workflows before final CI closure. Human review and merge remain pending.


## 2027-01-01 — REC-02 Firebase Admin retirement (PR #257)

- `firebase-admin` is removed from the current application dependency manifest and lockfile on the REC-02 candidate branch.
- The legacy writer `scripts/upsert-student-firestore.mjs` is retired; historical `data/students/*.firestore.json` snapshots remain repository fixtures only.
- `@vercel/oidc` and `google-auth-library` remain because the separate Google Drive/Docs Workload Identity Federation flow still uses them.
- The historical November audit table above is immutable historical evidence and must not be interpreted as the current dependency tree. REC-02 exact-head CI and deployment evidence are recorded in the PR and Issue #58; no Production deployment or data mutation is implied.
- PR #257 remains Draft pending independent review and human merge approval. Its six GitHub Actions checks passed on head `832b102c87f79b89625ecee18dd91974fbbb21e7`; Vercel deployment was rate-limited by `api-deployments-free-per-day` and is not verified.
