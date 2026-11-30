# Testing and verification

## Independent workspace navigation - 30 November 2026

Bounded frontend correction over the existing uncommitted patch, on main at
`9a1269addb39844854561a2d17bc2a0c9d98d3b7`. Initial status already contained
frontend/docs modifications, PolishRelease.test.tsx, WorkspaceCorrection.test.tsx,
and the unrelated owner backup; all were preserved. No backend/database service,
production resource, API contract, dependency, migration, staging or commit changed.

Ten new DiscoveryNavigation regressions cover empty-catalogue destinations, exact
My team prerequisite and return action, authorized UUID/copy success/denied/missing
Clipboard API, creation help retention, session-validated no-scope restoration,
rejection of scoped detail/cursor hints without an event, no invalid scoped reads
or navigation POSTs, and normal membership/inbox reads after explicit selection.
The seed helper type now accepts the existing nullable Navigation.hackathon type.
Existing invitation, session-revalidation and retained-command suites remain intact.

Actual checks (Windows, Node 22.15.0/npm 10.9.2, existing locked dependencies):

| Working directory / exact command | Result |
| --- | --- |
| frontend: `npm.cmd test -- --maxWorkers=1 src/DiscoveryNavigation.test.tsx src/WorkspaceCorrection.test.tsx src/Invitations.test.tsx src/SessionRevalidation.test.tsx` | **151 passed**, 4 files, 104.29 s |
| frontend: `npm.cmd test -- --maxWorkers=1` | **576 passed**, 22 files, 250.73 s |
| frontend: `npm.cmd run typecheck` | Passed, exit 0 |
| frontend: `npm.cmd run build` | TypeScript/Vite passed, 51 modules, 2.45 s |
| frontend: `node test-results/independent-navigation-20261130/navigation-browser.cjs` | **2 viewport scenarios passed**, 375/1280px, **8 screenshots**, zero page errors |
| root: `git diff --check`; `git diff --cached --name-only` | Exit 0; nothing staged |
| root: `git diff --quiet -- backend frontend/src/api.ts frontend/package.json frontend/package-lock.json` | Exit 0; protected paths unchanged |

The new ignored artifact directory is
`frontend/test-results/independent-navigation-20261130/`: navigation-browser.cjs,
browser-final.log and {discover-empty,my-team-empty,invitations-empty,
create-prerequisite}-{375,1280}.png. The harness serves dist from an ephemeral
loopback port and intercepts all API/auth/health traffic; no live backend, real
accounts, OS clipboard writes or database is used. Keyboard Tab/Enter traverses
enabled workspace buttons, active selection and heading focus are checked, copy
success/failure is simulated, creation disclosure stays open across navigation,
and no scoped requests/POSTs occur before selection. An in-memory catalogue is
then refreshed and selected; canonical team/membership/inbox loads are verified.
All eight captures passed document-width overflow assertions. Mobile Invitations
and desktop My team screenshots were also inspected visually.

Initial verification exposed only test/harness issues: an ambiguous duplicate
return-action selector, an overly narrow seed-helper type, and a browser locator
that omitted the actual invitation-heading prefix. These were corrected; the
final results above supersede those failed attempts without removing coverage.

Live backend integration, browser/OS clipboard permissions, screen-reader output
and production cookies/SSE remain owner checks. This mock-backed browser run does
not establish live backend or PostgreSQL correctness. Owner exercise: repeat the
empty-catalogue navigation using the Network panel, then select a valid event and
explain why scoped requests start only after that selection.

## Account/profile placement and persistent workspace tabs - 30 November 2026

Correction on top of the existing uncommitted polish patch; branch main and HEAD
`9a1269addb39844854561a2d17bc2a0c9d98d3b7` remain unchanged. The owner-created,
untracked `merge_dev_before_0006.backup` is unrelated and was not opened/modified.
Windows PowerShell, Node 22.15.0/npm 10.9.2, existing locked dependencies.
No backend service was started or accessed; no database, credential, migration,
production configuration, staging, commit, push or deployment operation occurred.
The owner's already-running Vite process was left running; browser verification
used an independent ephemeral loopback static server with intercepted API traffic.

| Working directory / exact command | Actual result |
| --- | --- |
| frontend: `npm.cmd test -- --reporter=dot --maxWorkers=1 src/Invitations.test.tsx src/WorkspaceCorrection.test.tsx` | **74 passed**, 2 files, 31.66 s |
| frontend: `npm.cmd test -- --reporter=dot --maxWorkers=1` | **566 passed**, 22 files, 196.23 s |
| frontend: `npm.cmd run build` | TypeScript and Vite passed, **51 modules**, 2.60 s |
| frontend: `npm.cmd run typecheck` | Final check after test-navigation updates passed, exit 0 |
| root: `node frontend/test-results/workspace-correction-20261130/correction-browser.cjs` | **28 screen/viewport combinations passed**; no page errors |
| root: `git diff --check`; `git diff --cached --name-only`; `git status --short` | Whitespace passed; nothing staged; pending patch plus unrelated backup retained |
| root: `git diff --quiet -- backend frontend/src/api.ts frontend/src/hooks frontend/package.json frontend/package-lock.json` | Exit 0; protected paths unchanged from HEAD |

Eleven new cases cover initial account placement/collapsed editor, saved alias
presentation without duplicate selected text, retained draft/search/workspace DOM,
in-flight profile save plus conflict/unknown recovery through closing, one accessible
mounted tabpanel, keyboard tab selection/associations, retained removal confirmation
and Cancel focus, hidden issuance/decision status and cursor retention, exact-key
invitation/creation recovery, secondary UUID disclosure and nonleader permission
boundaries. Existing tests navigate through the new explicit entry/disclosure/tab
before their original safety assertions. The initial detail-focus assertion now
runs before tab activation; the later assertion verifies user-directed tab focus.
No assertion was deleted, relaxed to accept a failure, or replaced with a mock of
mutation behavior. Original profile validation/CAS, stale-session, SSE, invitation,
admission and lifecycle regressions remain in the full passing suite.

Intermediate checks failed and were corrected: a new prop initially collided with
the existing active-response guard (8 transform-failed suites, no tests); test-only
ByRole options and literal fixture types failed TypeScript; a broad diagnostic run
had **16 failed / 282 passed**, then **2 failed / 296 passed** as old integration
flows were adapted to hidden panels. Hidden named summary queries and the final
stale-inbox Request membership flow were corrected explicitly. The selected tab
was lifted above the unchanged mutation-revision key so confirmed actions retain
the current tab; read/key/session ownership and canonical revision refresh remain.
Final targeted/full/build evidence above is the certification for this correction.

Chromium used installed chromium-1243 and the environment Playwright package. All
auth/API/health responses were mocked; SSE was aborted. Seven screens (initial
discovery, profile summary, profile editor, Members with confirmation, Join requests,
Find & Invite with one recommendation, populated inbox) each passed no-overflow
checks at **320/375/768/1280px**. The browser exercised manual profile save and a
simulated 503/reload/explicit version adoption, retained recipient/confirmation,
ArrowRight/Home/End selection, visible focus, one accessible panel, unchanged history
and no extra navigation HTTP/POST. Clipboard was synthetic; the OS clipboard was
untouched. A first browser assertion counted completed performance entries and
observed one extra entry over a longer interval; the final runner instead records
actual request paths, distinguishing independent SSE reconnects from domain reads.
The final navigation request delta was empty. Source transport/SSE code was unchanged.

Illustrative total document heights with the same two-member/one-recommendation
fixture: Members **1695px desktop / 2425px at 320px**; Find & Invite **2280 / 3319px**;
the prior all-expanded document was **4011 / 5899px**. These are fixture-specific
layout measurements, not performance benchmarks. Desktop discovery was 900px at
the 900px viewport; profile no longer occupied its top content flow. Desktop
Discovery and mobile Members/profile screenshots were visually inspected.

New runner and 28 captures are in ignored
`frontend/test-results/workspace-correction-20261130/`, named
`correction-{discovery,profile-summary,profile,members,requests,invite,inbox}-{width}.png`.
Logs are ignored `.tmp/correction-*.log`. The earlier polish runner/screenshots,
three retained polish components, api.ts and fixture source matched all **18**
selected hashes from the prior read-only audit; no historical evidence was changed.

Backend/race/load tests were not run for the frontend-only correction. Real OS
clipboard permissions, native mobile devices, screen readers, Firefox/WebKit and
integrated authenticated FastAPI/PostgreSQL acceptance were not exercised by this
run. The owner's earlier real-browser inspection is context, not a new acceptance
claim. Account/editor/tab toggles preserve memory; real reload/logout/credential
replacement and existing canonical revision remounts retain their documented
limits. No commit/deployment approval is implied; stop for owner visual review.

## Controlled UI/UX polish - 30 November 2026

Clean baseline: branch `main`, HEAD `9a1269addb39844854561a2d17bc2a0c9d98d3b7`.
Windows PowerShell, Node 22.15.0, npm 10.9.2; existing locked dependencies.
The ordinary shell and Node REPL failed before startup with a Windows sandbox
setup error; local shell work used the reviewed alternate execution mode.
No backend, database, production configuration, dependency or migration change;
no staging, commit, push, deployment, live API call or production-data mutation.

Commands below ran in `frontend` except where marked root:

| Exact command | Actual result |
| --- | --- |
| `npm.cmd test -- --reporter=dot --maxWorkers=1 src/PolishRelease.test.tsx src/ProfilesRanking.test.tsx src/ProfileUX.test.tsx src/Invitations.test.tsx src/Lifecycle.test.tsx src/BatchCompatibility.test.tsx src/CreateTeam.test.tsx` | **236 passed**, 7 files, 51.01 s |
| `npm.cmd test -- --reporter=dot --maxWorkers=1` | **555 passed**, 21 files, 145.54 s |
| `npm.cmd run build` | TypeScript passed; Vite **51 modules**, final build 2.22 s |
| root: `git diff --check` | Passed |
| root: `git diff --name-only`; `git diff --cached --name-only`; `git status --short` | Reviewed frontend/documentation scope; nothing staged |
| root: `node .tmp/polish-browser.cjs` | Final run passed: **12 screen/viewport combinations**, profile save/recovery, keyboard panel focus/scroll, retained confirmation/recipient, unchanged history/no additional POST, populated inbox and synthetic Clipboard API success; no page errors |

Nine new jsdom cases cover saved summary versus unsaved draft, full UUID clipboard
success, denied/missing clipboard support, duplicate clicks/stale feedback, mounted
panel navigation, pending/uncertain issuance, empty inbox placement/quiet pagination
and named populated invitation state. The existing inbox assertion now checks the
full session-derived UUID in its named card; no safety assertion was removed.
Existing suites continue covering normalization, catalogue/selection/validation,
CAS/conflict recovery, ranking selection, inbox cursors/missing-row recovery,
permissions/confirmations, SSE, session revalidation and stale responses.

The first captured focused run had **23 failed / 213 passed**: a new duplicate
account-handle string broke unique selectors, and one assertion expected the old
UUID paragraph. The profile now labels its username distinctly and the intentional
card assertion verifies the same complete UUID. The final focused/full runs above
passed. Earlier console printing failed on Windows encoding after logs were saved;
complete captured logs, rather than partial terminal output, supplied results.

Real Chromium used the installed `chromium-1243` executable with the environment's
Playwright package; the package's default browser revision was absent, so the first
launch failed without downloading anything. All API/auth/health/SSE traffic was
intercepted or blocked in a local-only harness serving production assets on an
ephemeral loopback port. No backend listener or SQL was involved. Screenshot review
caught an invalid 21-day browser-only invitation fixture; it was corrected to the
unchanged 24-hour contract, and the final runner explicitly awaits its named card.
Profile, team and populated inbox each passed no-overflow checks at 320/375/768/1280
pixels. Desktop team, narrow inbox and narrow editor screenshots were inspected.
Keyboard Enter moves focus to a visible outlined panel, preserves history and
scrolls to its actions. A simulated 503 save requires manual reload/version adoption
and retains the draft without another POST. Clipboard browser support was stubbed
so the real operating-system clipboard was untouched.

This task's runner and 12 screenshots were moved after execution to the existing
ignored `frontend/test-results/ui-polish-20261130/` location. The retained runner is
`polish-browser.cjs`; its output paths now use that directory. Task logs remain in
ignored `.tmp/polish-*.log`. No historical fixture, receipt or evidence was rewritten.
Backend/race/load tests were not run for this frontend-only patch. Native mobile,
screen reader, Firefox/WebKit, real clipboard permissions, and integrated HTTPS/
live session/network/recovery acceptance remain unverified. Owner review precedes
any separately authorized publication or live mutation testing.

## Profile UX and authoritative zone choices — 17 November 2026

Started from clean reviewed HEAD `28dec1c`. Windows PowerShell, Python 3.11.9,
Node 22.15.0/npm 10.9.2; existing locked dependencies. Local implementation only.
No live application/account, SQL, migration, credential, fixture reset, cloud,
staging, commit, push or deployment operation. Build output is generated locally.

| Directory | Exact command | Actual result |
| --- | --- | --- |
| frontend | `npm.cmd test -- --reporter=dot --maxWorkers=1 src/ProfileUX.test.tsx src/ProfilesRanking.test.tsx src/ProductAudit.test.tsx src/SessionRevalidation.test.tsx` | **149 passed**, 4 files, 28.55 s; final four added cases subsequently passed in the full suite |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q tests/test_profiles_matching.py tests/test_integrated_host.py tests/test_integrated_plan.py --tb=short -p no:cacheprovider` | **233 passed**, 22.04 s |
| frontend | `npm.cmd test -- --reporter=dot --maxWorkers=1` | **546 passed**, 20 files, 166.92 s |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q -m 'not database' --tb=short -p no:cacheprovider` | **2312 passed**, **32 database cases deselected**, 81.26 s |
| frontend | `npm.cmd run build` | TypeScript passed; Vite **51 modules**, 3.04 s |
| root | `git diff --check` | Passed; Git reports normal LF/CRLF checkout warnings |

There are **82 new frontend** cases and **29 new backend** cases. Frontend covers
natural ASCII-space aliases, preserved punctuation/hyphens, deduplication, entered
count before deduplication, exact 32/33-character boundaries, invalid/empty entries,
complete strict catalogue decoding including maximum bound, aliases and browser
disagreement/unavailability, keyboard/pointer combobox events and result bounds,
opt-in/out, corrected errors, precise server-error lifetime, version adoption,
matching-current-state uncertainty, reload failure, close/reopen/in-flight drafts,
401 expiry, logout/unmount cancellation and late success/denial isolation. Existing
negative skills fixtures use `bad/skill` because spaces are now valid editor input;
backend/raw SQL space rejection tests remain unchanged in meaning.

Backend adds complete catalogue equality against the unchanged ProfileBody
validator, deterministic repeat reads, private headers, guest/Origin/actor/query/
method refusal, overflow/empty refusal, canonical/invalid skill boundaries, alias/
opt-in versions and exact 70/30/novelty scoring. Exact current OpenAPI and integrated
route inventories include only the new GET (25 integrated routes including health,
nine service overrides); the legacy route gap is eight, with legacy hosts unchanged.
No required cases or assertions were removed or relaxed. Both backend runs retain
one existing Starlette/httpx deprecation warning.

Initial focused runs exposed a TypeScript narrowing error, an incorrect new test
boundary (30 letters + hyphen + letter is exactly 32), the legacy-gap count and a
POST test reaching existing strict-media middleware before method rejection. These
were corrected, with JSON supplied for the wrong-method probe. The first full
backend run had **2311 passed / 1 failed / 32 deselected**, 111.06 s: its exact
OpenAPI inventory lacked the approved GET. Adding that explicit entry preserved
the exact comparison; the full confirmation above passed. No timeout/assertion
weakening or runtime security relaxation was used.

Static review: modified Python parses in memory, edited local Markdown targets
resolve, and no files are staged. Matching/profile write services, ProfileBody,
PostgreSQL model/constraints/migrations, session-revalidation hook, dependencies,
CI and legacy hosts remain unchanged. Favicon PNG is byte-identical to HEAD;
index.html content matches HEAD respecting Windows checkout line endings. An
initial raw Git-blob comparison of index.html encountered CRLF versus LF and was
corrected to compare repository content; no source rewrite was needed.

Real PostgreSQL execution is **not run**. A TCP listener on loopback 5432 is not
database identity or authorization evidence. `MERGE_RELEASE_DB_PASSWORD` is absent;
the existing fixed `release_support.acceptance --confirm-profile-test` runner
requires the private existing credential. It was not invoked to prompt/fall back;
no old receipt, fixture, runner roster or schema was changed. Full offline tests
retain the fixed 30-case profile collection check, not a live pass.

Release recommendation: **CONDITIONAL**. Local offline implementation checks pass;
real browser/screen-reader/mobile acceptance remains required for popup focus,
touch selection, live announcements, zoom/scroll and layout. jsdom key events are
not native browser or assistive-technology proof. Drafts are memory-only and lost
on real reload/crash/logout/credential replacement. Deploying the new frontend
requires this additive backend endpoint first or together; an unavailable catalogue
blocks save with explicit read recovery. No public deployment/release is certified.

Final local-commit review, same date: actual runtime/test/document diffs reviewed
against full parent `28dec1ce8d0d4a573c9300828ae3811f870a7ec1`; exactly the same
22 source/test/document files, no generated output in the change set. No runtime
or test corrections were required. Corrected only the integrated guide's stale
endpoint/legacy-gap prose counts to 24/eight. Existing full 546/2312 and production
build evidence above remains applicable; suites/build were not rerun for this
documentation-only final review. Owner authorization now permits exactly one local
commit after unstaged/staged whitespace and exact-file review, with no DB access,
credential bypass, push or deployment. Git history supplies the commit identity.

## Session revalidation without workspace resets - 16 November 2026

Baseline: clean `1416c72434d5323ac5c80fb5f5854d53cda7f2c7`; the committed favicon
and index.html remain byte-identical. Windows, Node 22.15.0/npm 10.9.2, locked
dependencies; synthetic same-origin HTTP/EventSource and jsdom, no live account,
backend, database, public browser, deployment or fixture operation.

The initial targeted `SessionRevalidation.test.tsx` test failed before correction:
the existing workspace's `isConnected` became false immediately on focus, before
the deferred session response. This proves the React unmount path, without claiming
a real document navigation. After correction the same test retains DOM identity,
unsaved fields and scope throughout an unexpired matching-session 200 response.

| Directory | Exact command | Final actual result |
| --- | --- | --- |
| frontend | `npm.cmd test -- --reporter=dot --maxWorkers=1 src/SessionRevalidation.test.tsx src/DiscoveryNavigation.test.tsx src/Journeys.test.tsx src/Realtime.test.tsx` | **111 passed**, 4 files, 33.10 s |
| frontend | `npm.cmd test -- --reporter=dot --maxWorkers=1` | **464 passed**, 19 files, 188.13 s |
| frontend | `npm.cmd test -- --reporter=dot --maxWorkers=1 src/Admission.test.tsx` | **38 passed**, 30.16 s; unchanged admission suite investigated after the timeout |
| frontend | `npm.cmd run build` | TypeScript passed; Vite passed, 50 modules, 2.77 s |
| root | `git diff --check` | Passed |

Thirty new cases cover focus/blur/screenshot-like events, hidden/visible
minimize/restore, pageshow, rapid coalescing, superseded identity observations,
valid 200 DOM/scope preservation, 401/403/service failure, pending logout,
late account responses, credential/expiry replacement, local/persisted public
pagination and private inbox pagination, open profile drafts, explicit restoration,
absolute expiry including suspended timers, guest bootstrap, SSE continuity and
reconnect/reset canonical reads, and pending/uncertain journal non-replay/storage.
Current-scope 401/403 denials also hide immediately despite queued events; only
a genuinely replaced scope can fence an old denial as stale.
One earlier final-code full run had **463 passed / 1 failed**, 205.62 s: the first
unchanged admission case timed out finding the catalog button while its loading
state remained visible. The unchanged admission file then passed all 38 tests,
and the complete unchanged final code passed 464/464 on confirmation. No assertion,
timeout, dependency or test configuration was relaxed; one intermittent timing
failure remains recorded rather than claiming the suite is flake-free.
Existing reload/StrictMode, navigation-generation, stale read and mutation suites
remain. Four old lifecycle race cases now assert sequential coalescing instead
of overlapping GETs/full-page loading; identity and navigation isolation assertions
remain, alongside new late-result tests for transports that ignore cancellation.

No backend, authentication policy, business logic, dependencies, migration or
deployment files changed. All **1169** captured prior ignored evidence hashes
are preserved. Source/secret/artifact/link review covers the bounded change.
Raw logs and the pre-fix source snapshot are in the new ignored
`frontend/test-results/session-refresh-*` directory; historical receipts were
not rewritten. Full backend tests were not run for this frontend-only component.

Recommendation is **CONDITIONAL for live release**: offline acceptance passed;
no commit/push/deploy or public manual check was performed. After separately
approved deployment, the owner can use an existing authorized account to select
a hackathon, paginate, open/edit an unsaved draft, switch tabs, minimize/restore
and take a screenshot. Inspect document requests/navigation timing to distinguish
an actual reload from a React remount, and confirm unchanged DOM/view/no POST.
Do not create live mutations or revoke resources just to exercise this checklist.
Browser discard/crash/manual reload cannot retain memory-only drafts/journals;
only validated public navigation hints are recoverable. 403/network/service failures
still hide the workspace with explicit recovery; revocation detection is not
instant cross-tab notification. No HMR code is included in the production HTML.

## Render setup input diagnostics - 15 November 2026

Windows PowerShell, Python 3.11.9, existing locked dependencies. Synthetic input
validation only; no real environment secrets, DNS, database, setup, migrations,
listener/service startup, cloud action, commit or push. No acceptance rule changed.

| Directory | Exact command | Actual result |
| --- | --- | --- |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q tests/test_render.py tests/test_railway.py tests/test_production.py tests/test_ci_configuration.py tests/test_release_support.py --tb=short` | **467 passed**, 10.49 s; one existing Starlette/httpx deprecation warning |
| backend | `.\.venv\Scripts\python.exe -B -m app.render.check` | Passed offline Render contracts |
| backend | `.\.venv\Scripts\python.exe -B -m app.railway.check` | Passed unchanged Railway contracts |
| backend | `.\.venv\Scripts\python.exe -B -m app.production.check` | Passed unchanged VPS contracts |

Seventy new regressions cover every input diagnostic category, failure ordering,
documented Docker defaults, secret-format boundaries and refusal, unknown/forged
exception categories and exact sanitized stderr. Rejected input never reaches
DNS, initialization or the HTTP listener. Exceptions are not stringified, and
normal serve remains runtime-only. Published acceptance decisions were also
compared offline with the pending implementation: **758 synthetic cases, zero
acceptance changes**. Local results are retained under the new ignored `backend/test-results/render-input-review-*`
directory. Historical evidence is retained, not rewritten.

The full backend/frontend/build suites were not rerun for this diagnostic-only
patch. Previous results below retain their original scope. Live cause is still
unknown: owner confirms throttle absent, full setup SHA, explicit PORT 10000 and
owner merge_prod_user, without exposing credentials or dashboard environment.
The complete validation trace and private review checklist are in
[RENDER.md](RENDER.md#setup-input-rejection-offline-diagnosis). Stop before setup
retry, publication or deployment; no permission/credential relaxation is justified.

## Render setup-owner compatibility - 15 November 2026

Python 3.11.9 on Windows PowerShell with existing locked dependencies. Only
synthetic env/DNS/connections/processes were used in the focused tests; no database,
setup, migration, server/browser, cloud, commit or push action was performed.

| Directory | Exact command | Actual result |
| --- | --- | --- |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q tests/test_render.py tests/test_railway.py tests/test_production.py tests/test_ci_configuration.py tests/test_release_support.py --tb=short` | **397 passed**, 13.69 s; includes **143 Render cases** |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q -m 'not database' --tb=short` | **2213 passed**, 32 database cases deselected, 125.95 s |
| backend | `.\.venv\Scripts\python.exe -B -m app.render.check` | Passed offline Render contracts |
| backend | `.\.venv\Scripts\python.exe -B -m app.railway.check` | Passed unchanged Railway contracts |
| backend | `.\.venv\Scripts\python.exe -B -m app.production.check` | Passed unchanged VPS contracts |
| root | `git diff --check` | Passed |

Fifty new regressions cover explicit reviewed owner selection, missing/unknown/
reserved names, runtime refusal, exact connected identity, database/TLS/version/
owner/CREATE ROLE rejection, schema CURRENT_USER ownership, bounded setup engine,
Blueprint validation and CLI rejection before status-listener construction. Existing
transactional rollback/replay, exact0006, runtime authentication/CSRF and platform
checks remain. One existing Starlette/httpx deprecation warning remains.

The new ignored local audit helper runs from repository root:

```powershell
$ownerEvidence = Get-Content backend/test-results/render-owner-current.txt
.\backend\.venv\Scripts\python.exe -B (Join-Path $ownerEvidence 'check_repository.py')
```

It checks the explicitly bounded source delta, secret/artifact patterns, Python
AST/imports, JSON, local Markdown paths/fragments and unchanged source/evidence.
All **1122 baseline evidence paths** retain their hashes/ignore status (including
the new pointer captured at baseline). Shared guard/grant files, migrations, CI,
frontend, Docker/Caddy and root fresh-resource Blueprint stay byte-identical.
No actual account privilege is established by these tests. Frontend/build and
native/live deployment checks were not rerun for this backend-only change. The
existing Oregon database must not be recreated or modified during review.
Configuration and remaining live requirements: [RENDER.md](RENDER.md).

## Previous local release review - 15 November 2026

Actual environment: Windows PowerShell, Python 3.11.9, Node 22.15.0 and npm 10.9.2;
existing locked dependencies. No database, migration, startup, browser, benchmark,
Docker build, hosted CI or cloud action was run. These are offline results for
the documentation cleanup plus the already pending Render/Railway adapters.

| Directory | Exact command | Actual result |
| --- | --- | --- |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q -m 'not database' --tb=short` | **2163 passed**, **32 database cases deselected**, 153.27 s |
| backend | `.\.venv\Scripts\python.exe -B -m pytest -q tests/test_render.py tests/test_railway.py tests/test_production.py tests/test_ci_configuration.py tests/test_release_support.py --tb=short` | **347 passed**, 21.33 s; includes 93 Render cases |
| frontend | `npm.cmd test -- --reporter=dot --maxWorkers=1` | **434 passed**, 18 files, 239.02 s |
| frontend | `npm.cmd run build` | TypeScript passed; Vite 50 modules, 3.88 s |
| backend | `.\.venv\Scripts\python.exe -B -m app.render.check` | Offline Docker/Caddy/Blueprint contract passed |
| backend | `.\.venv\Scripts\python.exe -B -m app.railway.check` | Retained Railway contract passed |
| backend | `.\.venv\Scripts\python.exe -B -m app.production.check` | Retained VPS contract passed |
| backend | `.\.venv\Scripts\python.exe -B -m pip check` | No broken requirements |
| root | `node --check load/board.js` | Syntax passed; benchmark not executed |

Check `$LASTEXITCODE` after each PowerShell command. Linux uses `.venv/bin/python`
and `npm`. Frontend verification uses one worker because earlier parallel runs
showed timing intermittency; assertions, timeouts and isolation were not weakened.
The existing Starlette/httpx deprecation warning and Vitest environment-performance
advice remain. No linter is configured and no dependency was changed/downloaded.

## Documentation, source and artifact validation

All local Markdown file links and fragments, backend import targets, Python
AST/compilation, JSON, Docker COPY sources, migration graph and retired-document
executable references are checked by the new local-only audit helper:

```powershell
$releaseEvidence = Get-Content backend/test-results/release-review-current.txt
.\backend\.venv\Scripts\python.exe -B (Join-Path $releaseEvidence 'check_repository.py')
git diff --check
# During the reviewed staging step, before the authorized local commit:
git diff --cached --check
```

The helper also checks high-signal secret/artifact patterns, new-document whitespace,
exact archived code blocks, unchanged non-Markdown sources and all 1044 baseline
ignored evidence hashes. The baseline includes the new audit pointer created at
capture. No historical receipt was modified. Three matches in unchanged old tests
are synthetic credential/Origin/redaction fixtures. This is a targeted scan, not
an exhaustive secret audit. The first archive check found doubled Windows line
endings in two copies; normalization restored exact original code blocks before
staging. No content was removed to satisfy validation.

Final static review passed: **336 source paths**, **46 Markdown files**,
**206 Python files** compiled in memory, **761 local import targets**, **366 local
Markdown links** and **56 fragments**. All 290 non-Markdown starting paths remain
byte-identical; no executable reference to a retired document remains. The six-
revision migration graph has the sole head `0006_profiles`. Working-tree
`git diff --check` passed. Staged checks are a required gate before the local commit.

The before/after classification, per-removal reasons, complete retained inventory
and exact release delta are in the [documentation audit](archive/DOCUMENTATION_AUDIT.md).
The helper/baseline/results remain ignored locally and are not a public CI dependency.
Earlier verification tables are retained once in
[engineering history](archive/ENGINEERING_HISTORY.md#testing-before-release-cleanup),
with detailed dated entries in [the progress journal](archive/PROGRESS_HISTORY.md).

## GitHub Actions contract

[ci.yml](../.github/workflows/ci.yml) is unchanged from the published baseline.
The owner reports all five expanded jobs passed at `bb60ab3`; this release still
needs a new hosted run after separately approved publication. No run URL was
fetched or invented during this review.

The workflow retains the offline job and four exact PostgreSQL 17 revisions:
`0003_auth`, `0004_admission`, `0005_invitations`, `0006_profiles`. Health options
use `--health-cmd=pg_isready --health-interval=5s --health-timeout=5s --health-retries=10`,
without the former broken multiword quoting. Readiness is not authentication;
guarded bootstrap/suites verify real identity and revision.

The Ubuntu runner resolves the service PID and runs its Python through
`sudo nsenter --net`, preserving checkout/interpreter filesystem while joining
only the PostgreSQL container network namespace. Fixed loopback guards stay intact.
Service/admin input matches the run/attempt; the app role gets a fresh password.
Authenticated API suites and the distinct 50-caller last-seat race remain required.
Strict native exits, exact completed suite counts, invariant verification and
sanitized receipt uploads reject missing/skipped/inconclusive results. No workflow,
runner guard or required test was removed or relaxed.

## Historical PostgreSQL evidence

| Suite | Retained result | Scope qualification |
| --- | --- | --- |
| Profiles | 30/30, exact `0006_profiles` | Historical source/native-bound receipt |
| Realtime | 4/4, exact `0005_invitations` | Historical source/native-bound receipt |
| Lifecycle | 10/10, exact `0005_invitations` | Aggregate report and owner-confirmed exit; no independent native/source receipt |
| Invitations/G1 | 13 cases x 3, including three 50-caller last-seat races | Prior source/provenance limits in [G1_ACCEPTANCE.md](G1_ACCEPTANCE.md) |

Offline tests cannot certify PostgreSQL serialization or rebind old certificates
to new source. Never reset fixtures, rewrite receipts or reuse a consumed campaign.

## Remaining live and performance gates

Full integrated browser acceptance remains incomplete. The original campaign is
consumed and uncertified; [integrated host](INTEGRATED_HOST.md),
[browser safeguards](BROWSER_ACCEPTANCE.md) and
[recovery history](archive/ENGINEERING_HISTORY.md#batch-d-recovery) explain its limits.
Real mobile/keyboard, cookie, proxy, two-client SSE and reconnect checks remain.

[Release validation](RELEASE_VALIDATION.md) uses explicit isolated targets for
10,000 users, 2,000 teams and 100 clients. No measured p95 exists; <200 ms is the
acceptance target. Never seed/load-test retained acceptance or Free production.

Docker/Caddy binaries are absent locally. No native Caddy validation, image build,
Linux/container startup, managed role/grant/setup, Render Blueprint validation,
512 MB peak memory/0.1 CPU measurement, public HTTPS or new hosted CI was run.
Offline contracts passed; live success is not claimed. Use [RENDER.md](RENDER.md)
for exact settings, initialization and remaining deployment checks.
