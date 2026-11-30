# Merge authentication, discovery, creation, admission and invitation UI

## Independent workspace navigation - 30 November 2026

All authenticated workspace destinations are available without selecting a hackathon.
Previously native disabled buttons and stored-navigation validation both blocked
My team and Invitations. Navigation hints now allow either destination with null
hackathon, while team detail IDs and scoped team cursor histories still require a
valid scope. Account/generation fences, validation and session rechecks are unchanged.

With no selection, My team explains the prerequisite and provides Go to Discover
teams. Invitations reuses the authorized actor's full UUID and existing clipboard
success/failure feedback. Its inbox is still scoped: frontend api.invitations and
backend own_invitations require hackathon_id. No global inbox/aggregation is added;
no scoped loader, SSE connection or mutation form mounts without verified selection.
The Create a team disclosure remains visible with prerequisite help; it submits
nothing, and its expanded state survives switching these unscoped destinations.
Selecting a catalogue item enters the unchanged scoped workspace, creation journal,
membership reads, team panels, permissions and recovery paths. No new dependency,
API, persisted private state, key, backend or database change is involved.

Owner exercise: open My team and Invitations with an empty catalogue; inspect the
Network panel and explain why only a later explicit valid selection can mount
SelectedWorkspace and issue hackathon-scoped requests.

## Account placement and persistent workspace tabs - 30 November 2026

This correction supersedes the earlier unapproved jump-link presentation below.
The compact authenticated header owns a Profile entry. It reveals a dedicated
account section and hides the workspace without unmounting either. The selected
account surface is tied to the authenticated epoch; credential/account replacement
still closes it and resets the keyed profile. Explicit activation reads the saved
summary once, with no automatic reload/rebase of an existing draft. Edit profile
reveals the retained editor and loads the zone catalogue. Closing the editor or
returning to the workspace preserves drafts, search, pending saves and recovery.
Focus moves to the account heading on entry and the Profile button on return.
The saved chips are hidden during editing; the zone picker shows an old saved
identifier only when it differs from the explicitly selected value. Exact aliases,
normalization, validation, acknowledgement checks and CAS choices remain unchanged.

Team details now use a horizontal tablist with one selected tab, roving tab stops,
ArrowLeft/ArrowRight wrapping and Home/End. Each tab controls its labelled panel.
Inactive panels use HTML hidden and remain mounted: they cannot take keyboard focus
or appear in the accessibility tree. Explicit selection focuses the tab and brings
the sticky tablist into view without history entries or loader/key changes. Tab
labels derive Pending/Needs recovery/Check result/Confirmed from existing account
journals; uncertainty is never displayed as confirmation. Lifecycle recovery remains
outside the tabs. Only the new presentation selection is held above the unchanged
mutation-revision key so canonical refresh does not switch the user back to Members.
Open team and requests from My team explicitly selects Join requests.

A compact Create a team entry precedes the active content; its form follows the
workspace and starts collapsed. The form always stays mounted. Pending, uncertain,
confirmed, assigned and rejected command indications remain visible at the entry,
including directions to recover only the original uncertain request. Opening it
focuses and scrolls to the retained form. Navigation never submits or replaces keys.

The hackathon catalogue/list/pagination stays primary; the existing UUID-only lookup
is a collapsed secondary disclosure with retained input/results. No name search or
API is added. Scoped spacing rules reduce discovery/empty-state padding, account
form repetition and mobile gaps. Profile and workspace navigation are memory-only;
real reload/logout and existing scope/revision rules retain their original limits.
Actual local verification and browser qualifications are in TESTING.md.

## Controlled UI/UX polish - 30 November 2026

Local presentation refinement, preserving existing API, session and journal owners.
The profile shows a compact saved summary after the first explicit editor load;
readable skill chips do not change canonical values. Summary values come from the
acknowledged baseline, never the unsaved draft. The existing searchable zone picker,
validation, version adoption and memory-only draft recovery remain unchanged.
Ranked participant cards retain the exact 70/30 calculation and selection action.

Invitations begins with the authenticated public UUID and an accessible Clipboard
API action. Missing/denied clipboard support gives manual-copy feedback; generation
checks suppress delayed feedback after account replacement/unmount. No clipboard
fallback requests permission or exposes credentials. Empty inbox guidance and quiet
idle pagination retain existing cursor/recovery controls. Security details are in
contextual help; uncertain command explanations remain visible at their actions.

Team details use three bordered panels: Members, Join requests, Find & Invite.
Jump links focus and scroll to mounted sections without changing browser history,
workspace tokens or read loaders. This avoids tab-unmount draft/confirmation loss
and collisions with the existing public navigation history owner. Membership and
leader gates remain in their original components. Roster rows distinguish leaders;
leave/removal confirmations and succession/final-departure explanations remain.
The detail heading takes focus on its initial successful read only.

Create Team follows active workspace content and remains mounted outside its keyed
view/revision subtree. Its input and unresolved command therefore survive ordinary
workspace navigation as before. App-lifetime journals and recovery filtering are
unchanged. Whole-workspace changes, successful command revisions, session failures,
account replacement and real reloads retain their existing lifetimes; this is not
new persistent recovery. Exact evidence and browser qualifications: TESTING.md.

## Routine session checks preserve mounted UI - 2026-11-16

The pre-fix regression reproduces an unnecessary React unmount: focus/pageshow/
history called restore(), set checking and aborted the authenticated scope; App
removed Discovery/Profile and subsequently remounted both under a new epoch. The
saved public navigation hint recovered only part of that state. No actual document
reload or HMR was needed. No new live browser/network attribution is claimed.

Routine focus, visible visibilitychange, pageshow and popstate now check the cookie
in the background. An unexpired reply matching user UUID, CSRF and absolute expiry
keeps the authenticated epoch/signal and component instances. Selected hackathon,
view, public and private pagination, open editors and drafts remain in memory.
Blur/hidden events alone do not revalidate. No check navigates home on valid
same-session success. Genuine reload/bootstrap and explicit Restore session still
hide private UI and require fresh identity and scoped navigation restoration.

Session-check controllers are separate from the authenticated scope. One lifecycle
GET runs at a time; further events mark that observation obsolete and queue one
trailing GET. An obsolete reply cannot replace identity; explicit restore/login/
logout/expiry invalidate tickets and ignore even transports that disregard abort.
Queued events cannot conceal a 401/403 from the current scope: denial hides it
immediately and cancels the queue. Only a genuinely replaced scope fences old denials.
The existing 20-second request timeout remains. Latest valid identity replacement
rotates the scope; different-account navigation is cleared before private views
commit. Same-account replacement credentials also rotate/cancel old transports.
401 goes to sign-in; 403, network and service failures hide the workspace with
explicit recovery. Absolute expiry is enforced by the timer and synchronously
on return from a suspended tab. This does not add instant cross-tab revocation.

SSE keeps its existing independent reconnect probe and canonical read invalidation.
A healthy background session check does not restart it. Journals and mutation
transports remain intact for the same validated session; no POST/retry occurs
automatically. No new storage, persistence fields, API/security/dependency or
deployment changes. Only existing public navigation hints are serialized.
Offline verification and owner-approved live follow-up: [TESTING.md](TESTING.md).

## Batch A profiles, ranking and essential UX

Profile UX refinement, 17 November 2026: natural skill entry previews canonical
hyphenated labels; only those labels reach the unchanged backend matching contract.
The searchable zone combobox loads `/api/profile/timezones`, keeps its search
separate from explicit selection, displays saved/selected identifiers distinctly,
and preserves aliases. Arrow keys navigate, Enter selects without saving, Escape
dismisses and Tab leaves normally. Pointer selection and clear/optional accepted
browser-zone buttons remain explicit. At most 50 matches are displayed with a
total/narrow-search notice. Save is unavailable until a valid catalogue loads.

Drafts, search/errors and baseline version belong to the session-scoped panel and
survive close/reopen and canonical reload. Reload keeps controls locked until the
user explicitly adopts the observed version with the retained draft or discards it
for saved values; neither choice sends a POST. Unknown outcomes still require that
read and deliberate choice, with no rollback inference or silent rebase/replay.
Blur/submit validation, correction of prior errors and discovery-dependent zone
validation update aria-invalid/descriptions. Canonical preview is not a noisy live
region; error/result announcements retain restrained roles and first-error focus.
Definite server rejection stays until payload changes or explicit recovery.
Auth/account cleanup still cancels/fences all reads/saves. Drafts are memory-only;
real document reload, crash, logout or replacement credentials discard them.
This supersedes the earlier close/reload draft loss, not the session model.

An explicit account-scoped editor loads/saves skills, IANA time zone and discovery
opt-in through the existing same-origin session/CSRF transport. Version conflicts
or unknown save delivery require canonical reload; there is no automatic retry or
persistent profile cache. Account/session cleanup aborts and fences old saves.
The panel has a distinct profile/epoch key from Discovery to preserve identities.

Current leaders can explicitly load paginated teammate rankings next to the
existing invitation form. Every row shows name/username, new skills, normalized
components and weighted points. Select fills the existing recipient UUID field;
advanced manual UUID entry remains available. No directory/name search is added.
Mounted rankings inherit SSE read invalidation; stale snapshot cursors require a
restart. Profile changes require manual ranking refresh. No command key/reply or
workspace ownership protocol changes. Invitation/applicant GETs now include human
labels; recovery records retain their original identifiers. Registration gives
field-specific validation/focus, and lifecycle confirmation/status names the
operation and consequences. Existing tests/assertions remain; new compatibility
coverage checks SSE, confirmation/draft preservation and permission loss.

These are jsdom/offline behaviors, not new browser/mobile/keyboard/HTTPS evidence.
Old browser hosts exclude the profile/ranking router and gain no manifest scope.
Full contract and remaining guarded work: RANKING.md and [historical batch a review](archive/ENGINEERING_HISTORY.md#batch-a).

## M-020A SSE invalidation

The current authenticated hackathon workspace opens one same-origin EventSource
at /api/hackathons/{id}/events. Server frames must match the current actor/scope
and strict bounded schema before they can invalidate. Every reset refetches;
duplicate invalidation IDs are ignored. Old source callbacks, session probes and
reconnect timers are fenced/closed on workspace, identity or session changes.
Layout cleanup stops the old owner before new layout effects can receive queued
events; connection setup stays passive. An offline regression demonstrates why
passive cleanup alone could expire the newly selected workspace.
Reconnection probes the current cookie session, then reconnects with bounded
2-to-30-second exponential backoff. Missing EventSource support falls back to
manual refresh with nonintrusive connection status. No cross-origin URL or token
query string, client persistence, automatic mutation retry or command replay.

A read-only invalidation context refreshes mounted board, detail, membership,
private request/invitation and roster reads. Same-loader background refresh keeps
successful content/forms mounted; errors still clear inaccessible data, and
changed loaders/navigation keep existing loading/abort behavior. Mutation journals,
workspace ownership tokens, selected views and cursor histories are unchanged.
Pagination can show existing stale-cursor recovery; SSE does not silently navigate
to another page. Reconnect resets repair missed updates after offline/worker gaps.
SSE does not restore mutation keys after reload/crash; that existing limit remains.

Real PostgreSQL delivery, browser/mobile/keyboard, buffering/proxy/HTTPS and load
acceptance remain pending. Legacy browser hosts explicitly exclude the new router;
their manifests/budgets are not extended. Contract and owner proposal: REALTIME.md.

## M-019A lifecycle controls

Canonical membership matching the current detail team enables Manage membership.
It loads a private, bounded member roster on explicit expansion, with display-name
removal buttons only for the currently displayed leader. Every first leave/remove
requires inline confirmation and supports Cancel. Backend authorization remains
authoritative. Leaving the leader transfers to earliest joined_at/user UUID; final
departure tombstones the team. Successful receipts trigger canonical membership,
detail/list/roster refreshes, never optimistic roster synthesis.

useLifecycle keeps exact commands/keys in account-bound App-lifetime memory.
Session abort fences late callbacks; workspace tokens prevent old 401s from
expiring the new workspace. Sticky uncertain commands remain reachable outside
the detail/roster, even when the member or team disappears. Only explicit original
retry uses the current session CSRF; no mutation replay on mount/navigation.
Confirmed commands can be followed by a newly confirmed command after a later
rejoin, with a fresh key. A former founder gets an explicit Start another team
action only after canonical membership is successfully teamless; uncertain creation
commands cannot be cleared. Reload/crash still loses command journals and keys.

The existing browser manifests/hosts cannot authorize lifecycle operations; the
hosts exclude the new router. Real browser/mobile/keyboard lifecycle acceptance
requires a separately reviewed fresh host/scope. Contract/tests/owner command:
[LIFECYCLE.md](LIFECYCLE.md). No new storage, dependency or auth model.

## M-016 - exact UUID discovery and validated navigation hints, 2026-11-13

The owner authorized this bounded frontend change after reporting M-015F
incomplete/uncertified, its guarded backend stopped and current-state verify
passed. A read-only local listener inventory confirmed no TCP listener on 5173
before editing. Old fixtures and both manifests are retained unchanged. No live
API, browser, PostgreSQL, server startup, registration or domain command was run.

Hackathons now has a labelled **Hackathon UUID** form. It accepts only the full
hyphenated UUID, normalizes hexadecimal case, calculates the exclusive predecessor
with BigInt (exact 128-bit arithmetic), and reads the existing catalog with limit=1.
Zero UUID uses the first page with no cursor. A returned neighbor is never a match;
the normalized returned ID must equal the requested ID. Malformed/oversized
responses fail validation. Loading, invalid input, missing ID, denied access and
network failures have accessible feedback; retries are explicit. A separate
**Select hackathon** button uses the existing selection flow. Lookup alone changes
neither selection nor either pagination history and sends no mutation. This is
exact-ID lookup across the catalog, with no name-search feature or backend change.

The original source diagnosis proved a React remount path: focus/pageshow called useSession.restore,
which enters checking, unmounts Discovery, then accepts a new session epoch. Its
former local selection/view/cursors were discarded. No document reload is needed.
There was no router, application location.reload call or component error-boundary
recovery that deliberately navigated home. StrictMode can replay development
mount/effect lifecycles. The installed React refresh runtime can remount changed
hook signatures; Vite's client can perform a full reload. Those are possible
development causes, not proof of the owner's historical events. No browser
navigation timing, document request or sanitized HMR-event evidence was available
to classify the reported resets as actual reloads. GET failures remain inline;
401 and blocking session checks hide private views. The 16 November correction
above supersedes routine foreground unmounts while retaining all failure handling.

The sole persistence exception is **public navigation hints** in per-tab
sessionStorage key `merge.discovery.v1` and namespaced history.state. The versioned
allowlist contains the public authenticated account UUID, a local navigation
generation, selected hackathon UUID, catalog/team cursor histories, view enum and
optional public team-detail UUID. It contains no names/response data, sessions,
passwords, CSRF, command payloads/keys, pending operations or workspace display
tokens. Nothing is put in URLs or localStorage. Earlier blanket no-storage
statements describe the previous implementation; credential and command
non-persistence remains unchanged. Private inbox/request pagination is still local.

Hints never supply identity or permission. Bootstrap/explicit restoration first
validates the cookie through /auth/session and hides private views while checking.
Routine foreground/history checks retain already authenticated UI while pending;
only a matching validated session preserves it after the reply. Only hints matching
the server-returned account can be considered during full restoration.
Restoring a selection fetches its canonical metadata through exact catalog lookup
and successfully reads scoped /me/team before mounting command forms; membership
null is valid. Detail/list/inbox then use their unchanged canonical scoped reads.
404/missing or 403 clears the saved selection and reports the error. Temporary
failures retain the hint with an explicit retry. A stale team cursor shows the
existing error and **Restart from first page** action; no cursor is authority.

Logout/expiry/identity replacement clears navigation and advances its generation.
Back/Forward entries from an older account/generation cannot revive it, even after
switching back to that account. Matching-session checks now keep mounted private
state and transports; blocking recovery or replacement still discards them. History
traversal also rechecks the session. M-016A originally superseded pending GETs with
overlapping replacements; the 16 November correction coalesces those intents into
one trailing observation while retaining the latest public history destination.
A newly validated different identity discards that hint; late older auth replies
cannot win. Guest, failed-check and signing-out states do not automatically
recheck the session on these events. Public history hints remain invisible until
identity is validated; an explicit logout cannot be aborted or replayed by these
events. Real document reloads restore hints only
after authentication; they still lose all mutation journals. SessionStorage may
be disabled, cleared, or lost on tab closure: navigation works in memory without
guaranteed reload restoration. Stored input is bounded to 256,000 characters and
2,048 cursors per list; malformed hints are discarded. App-owned Back/Forward
entries use the same URL; this is not a shareable deep-link router.

Catalog and team cursors are independent. Team-list position now survives view/
detail changes, focus restoration and reload; an explicit refresh/new hackathon
resets the corresponding list, and a confirmed mutation revision resets the team
page. Functional navigation updates preserve concurrent view/catalog changes.
Browser/HMR/crash reloads do not recover uncertain mutations or exact keys; keep
the existing warning and seek separately approved recovery when keys are lost.
Navigation restoration cannot resume or certify either interrupted host run.

Owner review/manual acceptance (not executed): in a separately approved fresh
guarded run, enter the reviewed Challenge A UUID, activate Look up UUID, verify
exact returned ID/name/sizes without workspace change, then explicitly Select.
Verify keyboard labels/focus/status, independent catalog/team pagination and
My team/Invitations navigation. With no pending command, check foreground return,
reload and app-owned Back/Forward: session checks hide private data, then restore
the verified selection/view/pages without POSTs. On another validated identity,
old navigation must be empty. Use offline mocked tests for absent IDs, denials,
network faults and expired sessions; do not expand the minimal live mutation/
security budgets or inject faults into the next run without separate approval.
Real browser/HMR/assistive-technology coverage remains pending. Exact offline
commands/results and failed intermediate runs are recorded in PROGRESS.md.

M-015B implements a separate exact-0005 host with bounded fixture/command scopes
and fresh final-state certification, plus a manually installed browser-only
response gate outside src and production bundles. Supported owner commands,
approval schema, complete journey order and limitations:
[BROWSER_ACCEPTANCE.md](BROWSER_ACCEPTANCE.md). No live action has been approved
or performed; real browser/HTTPS/mobile/assistive-technology acceptance remains
pending. Production frontend/session code and the legacy 0003 host are unchanged.
Same-process exact-key recovery works; host restart cannot adopt retained scopes.

M-015A readiness analysis proposed the smallest separate exact-0005 browser host,
retained four-account/two-hackathon write plan, approval gates, operating sequence
and full UI checklist in [BROWSER_ACCEPTANCE.md](BROWSER_ACCEPTANCE.md). At that
analysis checkpoint the host was unimplemented. Ordinary startup requires merge_dev and
the legacy host remains restricted to 0003. M-014C is committed at
`b8abacd5c0f5796488916da4884d2c672ee4eb6d`; historical no-commit wording below
describes earlier checkpoints. No new browser/HTTPS or database acceptance claim.

## M-014C - React invitation issuance, inbox and redemption

**M-014C-R1 repaired/offline verified, 2026-11-11:** the two final-review
old-hackathon issue/redeem 401 regressions pass unchanged. The same defect was
reproduced and repaired in creation, join-request and leader-decision mutations.
Full frontend: 261 passed; backend database-free: 1312 passed / 32 deselected;
typecheck/build passed. The earlier 242-pass result predates these schedules.
The R1 checkpoint created no commit. The subsequent final review reran all
checks and authorizes one local checkpoint; exact evidence is in PROGRESS.md.

Implemented for offline owner review, 2026-11-11, using the unchanged
[INVITATIONS.md](INVITATIONS.md) contract. No backend/schema/migration, dependency,
session model, persistent storage or browser-host permission change. M-014B is
committed as `2639c1fadffed6fb791496a023d63ddcdedff768`; 0005 is already applied.
Do not rerun migration or live tests. Earlier no-invitation-UI, 0004-current and
G1-open descriptions below retain their historical checkpoint scope. G1 remains
closed only within the audited owner-run local PostgreSQL acceptance scope.

### User workflow

The current leader of a selected canonical team gets **Invite a participant**.
The labelled recipient field accepts only an existing account UUID. There is no
username lookup/search endpoint or invented user list. A recipient can open the
selected hackathon's **Invitations** view and share their own session-derived
account UUID with the leader. This public identifier is not account authority.
Uppercase UUID input is canonicalized once before creating the command; surrounding
spaces and incomplete/username values are rejected with focused field feedback.
Issuance sends exactly `{recipient_id}` with current CSRF and a secure key.
Only a validated 201 acknowledges issuance; it never promises availability.
After confirmation, **Start another invitation** explicitly starts a distinct
command with a new key, including if the leader deliberately repeats a recipient.
Double submits cannot create concurrent duplicate commands.

The inbox reads only `/invitations/mine?limit=20&cursor=...` for the selected
hackathon, with Previous/Next and invalid-cursor restart. Every row must match the
current authenticated recipient before any row is rendered. Canonical status,
server availability, expiry and redeemed time come from the actual DTO. Dates are
displayed in the browser's local time; browser time never authorizes redemption.
The DTO has team UUID, not team name: each card labels the UUID and **View invited
team** opens the existing canonical public detail endpoint. No names or live data
are fabricated, and no unbounded background team lookup is introduced.

**Redeem invitation** sends exactly `{}` with that recipient's current session
CSRF and a separate secure key per invitation command. New redemption waits for
canonical My Team = null and a pending/available grant. These presentation checks
grant no authority; the backend rechecks recipient, current issuer, expiry,
membership and capacity. Availability reserves no seat. Already-redeemed or
unavailable rows stay visible without offering a new command. Expired/stale/full/
assigned/used/missing/denied/rate-limited errors give fixed actionable feedback;
unsuccessful commands never optimistically consume grants or add memberships.

Confirmed issue/redemption invalidates scoped canonical reads: active detail or
inbox and My Team refetch; discovery and inactive views fetch fresh on their next
activation. The inbox/roster comes only from GETs, never a mutation DTO. A failed
refresh cannot erase a confirmed command or cause another POST. A stored redeemed
reply is a historical acknowledgement, not proof of current membership.

### Recovery, security and response isolation

`useInvitations` lives in App above the session-keyed workspace, parallel to the
existing creation/admission journals. Records contain account/hackathon/team/
operation/recipient-or-invitation IDs, exact key, status and sanitized error
metadata, not session/CSRF/bearer or inbox DTOs. Native crypto.getRandomValues
generates 32 bytes as 64 hex characters, with no weak fallback. Keys and commands
are memory-only. Current transports use the latest valid session CSRF; no actor
field, cookie override, persistent key storage, automatic mutation retry or secret
logging is added.

Network/timeout/abort/malformed/unknown responses and outcome_uncertain freeze the
original command. Uncertainty stays sticky through later 401/403/409/422 replies;
only a matching validated success resolves it. Issuance cannot change recipient
while pending/unresolved. Redemption recovery uses the original hackathon/team/
invitation/key, even if a refresh removes the row, changes availability or finds
membership. Recovery cards contain command IDs only and belong to this account;
they are independent of inbox pagination and read failures. A new same-key call
after expiry may be denied while an earlier redemption remains committed; check
canonical membership and retain the original command for owner recovery rather
than silently replacing its key. A changed recipient after a definite issuance
rejection is a distinct command/new key; unchanged explicit retries reuse the key.

Session logout/restore/expiry synchronously aborts transports and marks in-flight
commands unresolved. Late successes and 401s from an older account/session cannot
update or end a newer workspace. Same-account sign-in restores original retries
with the new CSRF; other accounts cannot see/use that journal. Hackathon/team
navigation keeps each mutation in its original scope; completion never selects
another team or puts its success in another scope. Reads abort/ignore delayed
responses on navigation and pagination. Backend authorization remains authoritative.
If a leader loses authority, issuance controls hide until canonical leadership
permits them again; unresolved issuance is retained in memory, not bypassed.

R1 separates session ownership from display ownership. `useWorkspaceSignal`
creates a token in a layout effect after navigation commits; cleanup invalidates
it. Creation owns the selected hackathon lifetime because its form remains
visible across inner views. Admission and invitations own the selected view/team
lifetime. Tokens live above revision-keyed read children: canonical refresh and
inbox pagination do not revoke an otherwise current command. There is no new
render-time ref assignment for workspace ownership or change to session transport.

A response may settle its original account/scoped journal after navigation,
but only its still-current display token can expire the session or automatically
refresh canonical reads. Old successes/conflicts cannot remount another team's
draft. Current-workspace 401s still invoke the existing authentication failure
handling. Navigation does not erase or cancel the original command; returning
permits exact-command retry with a fresh display token and current-session CSRF.
Leaving and returning never revives an old token. Session changes retain their
existing transport-abort, unresolved-command and old-result isolation rules.

Pending/uncertain work installs a best-effort beforeunload warning. Keep the tab
open: reload, crash or closure loses keys and exact recovery commands. Canonical
membership/inbox reads cannot reconstruct an exact lost idempotent result. No
durable recovery or automatic new-key fallback is claimed; unresolved work after
that loss needs separately approved owner recovery. Session tokens and CSRF are
never persisted.

### Component map and offline limits

```text
App: useSession + useTeamCreation + useAdmission + useInvitations
  Discovery / SelectedWorkspace: account/session/hackathon-scoped invalidation
    TeamDetail: canonical team + existing TeamAdmission + InvitationIssuer
    InvitationInbox: bounded private pages + own account UUID + recovery commands
      RedemptionCard / CommandFeedback: exact retries and fixed status/errors
api.ts: exact three invitation endpoints, DTO/scope/state/time/reply validation
```

Timestamp validation preserves PostgreSQL/Python microseconds, so a valid
redemption immediately before expiry is not rejected by millisecond rounding.
The client validates recipient/issuer associations, schema/status, UUIDs, finite
ordered lifetime/consumption times, duplicate rows and next-cursor shape. Unknown
response fields are dropped. Tests use synthetic HTTP fixtures only, separate
from production views; exact evidence and file inventory are in PROGRESS.md.

Native forms/buttons, linked labels/help/errors, focused validation, status/alert
regions, wrapping navigation/actions and UUID overflow rules support keyboard and
responsive layouts. Initial team-detail heading focus now runs before paint, so
a deferred loading effect cannot steal focus after UUID validation. jsdom verifies
DOM focus and form submission, not browser
keyboard activation, screen-reader output, pixels, touch, viewport or zoom.
Real 320px/375px/desktop, keyboard/mobile/assistive-technology and HTTPS/cookie/
Origin acceptance remain unverified. No browser/server was launched. The existing
guarded browser host is still 0003-only, excludes invitation/admission/create
mutations and cannot target existing 0005. A separately reviewed exact-0005 host
and write scope is needed before live UI acceptance. No deployment, remote or
push; the prior intermittent frontend fetch-count concern remains documented.
Final review offline evidence: 261 frontend tests passed, typecheck/build passed,
backend database-free 1312 passed / 32 deselected. The initial concurrent review
run had three initial-loading timeouts (258 passed); the unchanged standalone
run passed all 261. Resource contention is a plausible explanation, not proven.
No assertion or timeout was changed; this does not resolve the earlier fetch-count
concern. The original M-014C 242-pass result predates the R1 cases. Exact commands,
failures, final review and 20-path inventory: PROGRESS.md.

## M-013B - React join requests and leader decisions

Implemented for offline owner review, 2026-11-11. Uses the existing M-013A
[ADMISSION.md](ADMISSION.md) contract and unchanged session/read/create workflows.
No backend, migration, privilege, dependency, persistent storage or browser-host
scope change. The M-012B/M-011A descriptions below retain their checkpoint scope;
their disabled-join/no-request UI statements are superseded by this section.

### Member and leader journeys

Open a team from discovery to see its canonical public detail. Nonleaders get
their own scoped /join-requests/mine read. Request membership is enabled only
after My Team is successfully null and their own request is successfully null.
Present/unknown membership or an existing pending/approved/rejected request blocks
a new command. Pending requests reserve no seats; capacity is not treated as a
client admission rule. POST {} uses a secure key and current-session CSRF. A
successful acknowledgement triggers fresh reads; only the canonical mine endpoint
supplies the displayed request status. An approved request says check My Team;
it does not synthesize membership. Terminal rejection has no re-request button.

The canonical team leader gets Pending join requests instead. Other users never
fetch this list. The server still authorizes every list/decision, and 403/404
responses hide applicants and offer a fresh team/permission check. The exact
bounded list requests limit=20, opaque UUID cursors, Previous/Next requests and
an explicit restart after a rejected cursor. Applicant UUIDs are displayed because
the documented DTO supplies no applicant names/profiles; none are fabricated.
Approve/Reject are labelled native buttons with per-request in-flight guards.
My Team links to the same team detail and guarded request controls.

Only {decision:"approve"|"reject"} is sent for decisions. A confirmed stored 200
acknowledges that command, then refetches the pending page, detail and My Team.
The discovery list is invalidated/remounted at page one on its next activation.
Read-refresh failure cannot erase a confirmed mutation and never automatically
POSTs again. Manual Refresh request and membership / Refresh requests and team
refetch canonical data; counts/status/leadership never come from optimistic rows.
No live event subscription or automatic polling is claimed in this milestone.

Full team, already-assigned, resolved-request, changed-leader, missing-resource,
validation, rate-limit and unknown-outcome errors have fixed actionable text.
Definite team-full rejection can be retried or changed to reject with a new key;
idempotency mismatch/unknown/malformed responses keep the original command
unresolved. Current leader/request authorization is always enforced by the backend.
Presentation gating cannot grant rights, and no unrestricted join is exposed.

### Journal, isolation and recovery

useAdmission lives in App above the session-generation workspace. Its journal
keys include validated account, hackathon, team and either mine or request UUID.
Records contain command key/decision/request UUID, status, uncertainty and fixed
error metadata, never Session/CSRF/bearer or cached applicant DTOs. Native
crypto.getRandomValues supplies 32 bytes encoded as 64 hex characters, with no
weak fallback. Exact same-command retries reuse the key; a changed decision gets
a new key only after a definite rejected attempt. Synchronous ref guards prevent
duplicate and opposite decisions before React rerenders.

Network/timeout/malformed/unknown responses, outcome_uncertain and session abort
retain the original command. Uncertainty is sticky across later 401/403/409/422
responses; only a validated matching stored success resolves it. Buttons offer
only the original approval/rejection while uncertain. If its request disappears
from a pending page, an original-command recovery row remains reachable after a
successful authorized pending-list read. It contains the request UUID/decision,
not cached applicant data. If leadership is lost, restore current permission
before recovery; never display an old applicant list to work around a denial.

Logout/restore/expiry synchronously abort transports, mark pending commands
unresolved and ignore late success/401 callbacks using the existing signal,
account and generation. Same-account sign-in can retry the original command with
the newly restored CSRF. Other accounts cannot read/use its journal. Navigation
allows the original operation to finish under its original scope; it never changes
selection or populates another team's status. A confirmed result invalidates
canonical reads only for that account/hackathon. View-owned reads still abort and
ignore stale results on team/page/account changes. App also guards read-driven
session expiry against an already-aborted authenticated generation.

Commands survive only this App instance. A best-effort beforeunload warning and
visible keep-this-tab-open instructions cover pending/unresolved work. Reload,
crash or tab closure loses keys; canonical status alone cannot prove an exact
ambiguous decision's stored reply. Do not infer rollback or silently issue a new
key if the journal is lost; obtain separately approved owner recovery. Browser
storage, raw cookie/Authorization headers and credential logging are not used.

### Components and acceptance limits

```text
App: useSession + existing useTeamCreation + new useAdmission journal
  Discovery / SelectedWorkspace: scoped canonical invalidation and navigation
    TeamDetail: canonical team + TeamAdmission, focus after detail load
      MemberRequest: canonical own status, membership eligibility, original retry
      LeaderRequests: authorized bounded pending pages + recovery commands
        DecisionActions / CommandFeedback: native labelled actions and fixed text
    MyTeam: canonical membership and Open team and requests
api.ts: validated request DTOs, exact four admission endpoints and stored replies
```

Scoped paths, UUIDs, statuses, finite ordered timestamps, exact decision response
ID/status and schema version are checked. Pending pages reject terminal/duplicate
rows and invalid next cursors. Unknown response fields are dropped. Own response
requester must match the authenticated account before display. Mutations use
same-origin cookies, no-store, strict JSON, current CSRF and one printable key;
the browser supplies Origin. No client actor identity is submitted.

Existing responsive/focus/reduced-motion CSS is retained; admission actions wrap,
applicant UUIDs break within cards, controls have native keyboard semantics,
request sections/list items have accessible names and progress/errors use live
status/alert regions. No CSS-hidden privileged content or fake live fallback.
jsdom tests cover native focus, DOM access, errors and response isolation, not
real-browser keyboard activation, pixel layouts or screen-reader announcements.
Manual 320px/375px/desktop/zoom/focus/screen-reader/HTTPS validation remains pending.

The browser host still excludes creation/admission routes, grants no team/request
writes, and requires 0003_auth; it refuses the already-upgraded 0004 merge_test.
No ordinary app.serve, PostgreSQL access, migration, credential prompt or browser
startup was performed. A separately reviewed guarded 0004 host/write scope is
required before live UI acceptance. Existing backend 105 admission executions
remain owner backend evidence, not frontend browser evidence. G1 stays open.
Actual offline checks and exact inventory are in PROGRESS.md.

M-012B adds the selected-hackathon Create Team form using the committed M-012A
contract in [TEAM_API.md](TEAM_API.md). **Offline verified only; real-browser
acceptance remains pending.** No backend, schema, dependency or browser-host
permission changes. Joining and other lifecycle actions remain unavailable.
M-011A sections below retain their earlier checkpoint scope; current behavior and
exceptions to discarded view state are recorded in this M-012B section.

## M-012B - authenticated team creation

The selected hackathon has a labelled, keyboard-submittable Create Team form with
field help, focused validation errors, live progress/error/success messages and
the existing responsive CSS/focus/reduced-motion policy. It waits for canonical
My Team to return null before enabling new creation; present/unknown membership
blocks new commands. Client rules match 1-120 Unicode code points, rejection of
ASCII-space-only names, NUL and unpaired surrogates, without trimming or Unicode
normalization. UTF-16 maxLength does not reject valid 120-emoji names.

api.createTeam sends exactly `{name}` to the fixed relative scoped /teams POST,
with same-origin cookies, no-store, application/json, current in-memory CSRF and
one Idempotency-Key. No actor, identity, size or generated team UUID is submitted.
The browser supplies Origin; cookie/auth/Origin/CSRF rules remain server authority.
Accept exactly 201 and the V1 stored envelope, literal founder count/version 1,
valid UUIDs and matching hackathon; also check the returned user UUID against the
current session. Extra response fields are dropped. This is an acknowledgement,
never a TeamView or synthetic live roster. Confirmed 201 (including replay)
refreshes My Team; the visible list resets to page one/refetches, while an inactive
list is invalidated and fetched fresh on its next activation. Details preserve
scoped GETs. A failed canonical refresh does not erase creation success; retry
reads without POST. Already-assigned 409 refreshes without claiming creation.

### Command lifetime and recovery

useTeamCreation lives in App above the workspace keyed by session generation.
Its in-memory journal is scoped to validated account/hackathon UUIDs. Commands
store exact name, random key, status, uncertainty and sanitized error metadata;
no bearer, CSRF, Session or canonical Team is stored in commands. Active requests
use the current session scope. Operation records (including settled records)
remain until this App instance is destroyed. Other accounts cannot see/use them.
No local/session storage, credential persistence, console logging or new library.

Generate 32 bytes through native crypto.getRandomValues, encoded as 64 lowercase
hex characters within the existing key contract. No time/Math.random fallback.
An edited meaningful name after definite rejection gets a new key; explicit retry
of an unchanged command reuses its key. Synchronous ref guards prevent duplicate
POSTs before React renders. No mutation automatically retries.

| Result | UI behavior |
| --- | --- |
| 201 initial/replay | Confirm success, disable more creation, refresh canonical reads |
| First 400/422 invalid_request | Fixed validation message; permit correction/new command |
| 401 | End the current workspace through useSession; no automatic retry |
| 403 | Fixed denied message and explicit Restore session action |
| 409 already_assigned | Block new creation, refresh My Team/list; no success claim |
| 409 idempotency_mismatch | Keep original command locked/unconfirmed; check membership/contact owner |
| 429 | Bounded Retry-After cooldown survives navigation; explicit retry only |
| outcome_uncertain, any 503, network/timeout/abort, malformed/wrong-principal/unknown response | Unresolved; retain exact name/key and offer original-command retry only |

Only documented pre-mutation status/code pairs establish a definite rejection:
400/422 invalid_request, 401 invalid_session, 403 invalid_csrf/origin_rejected/
client_identity_rejected/https_required, or 429 rate_limited. A status alone,
HTML/malformed error or unrecognized code cannot unlock the name; even an
outcome_uncertain body with an unexpected 400 stays unresolved.
Uncertainty is sticky across later pre-mutation errors (including 401/403/422):
such a response cannot prove the earlier outcome. The name is read-only until
the original operation is resolved. Only an authoritative 201 replay or
already_assigned resolves it. Membership becoming present alone cannot substitute
for the stored reply: new creation stays blocked, but only frozen original-key
replay remains available. No silent discard/new-key escape.

useSession exposes the existing generation's AbortSignal. start() invalidates it
synchronously on logout, expiry, restore or replacement. Creation callbacks check
signal/epoch/account before affecting a workspace or expiring a session. Abort
latches the old command unresolved because browser cancellation does not prove
PostgreSQL work stopped. Logging back into the same account can retry the same
command/key with newly restored CSRF; another account gets its own journal scope.
Hackathon navigation lets a request finish only under its original hackathon,
without changing selection or refreshing another scope. Existing read active
flags, aborts, absolute session expiry and cursor/detail navigation are retained.
No join/invite/request/leave/leadership/delete action is implemented.

### Persistence and acceptance limits

The journal survives in-app navigation, foreground checks and logout/login only
while this App instance lives. beforeunload warns for pending/unresolved commands,
but browsers may suppress it and crashes cannot run it. **Reload, tab closure or
crash loses the journal/key.** The UI says keep this tab open until resolved.
If the record is lost, do not infer rollback or submit a fresh key based on an
ambiguous outcome; use separately approved authoritative inspection/owner review.
Durable recovery across reloads is not claimed. Same-origin XSS remains outside
this client boundary, as with the existing CSRF.

Mocked HTTP/jsdom checks are not real cookie, browser layout/keyboard/screen-reader,
production HTTPS or PostgreSQL UI acceptance. Manual 320px/375px/desktop/zoom/focus
and approved delayed-response browser exercises remain pending. The existing
guarded browser host excludes creation; its auth-only manifest grants no team
writes. New live creation acceptance requires a separately reviewed host/write
scope and retained fixtures/invariant checks. Never switch to ordinary app.serve
to bypass it (ordinary Settings still target merge_dev). No live startup/credential
prompt, browser execution or PostgreSQL access occurred here. M-012A's 105 owner-
run backend passes remain separate evidence. G1 stays open.

Final M-012B commands/results and exact inventory are in PROGRESS.md. The sections
below describe earlier M-011A behavior/counts, not new M-012B live evidence.

**M-011A-R4: shutdown defect corrected offline; stop for owner review.** The R3
regression now passes. Timeout/incomplete drains remain unsuccessful independently
of later snapshots; final success is printed only after Engine/listener cleanup.
[BROWSER_HOST_AUDIT.md](archive/ENGINEERING_HISTORY.md#browser-host-audit) records the minimal source diff and
R3/R4 evidence. Live reads, scoped auth writes and all account/fixture prerequisites
still require separate owner approval; no live startup is authorized by this fix.

M-011A-R2 implements a separate retained-account-only test browser launcher in
`backend/test_support/browser.py`. Exact guarded inspect/serve/verify commands,
manifest budgets, per-connection/dependency checks and shutdown procedure are in
[BROWSER_ACCEPTANCE.md](BROWSER_ACCEPTANCE.md). Registration remains blocked;
ordinary app.serve is not safe for merge_test browser acceptance. Implementation
is offline verified only; live reads and scoped session/throttle writes require
separate owner approval. No browser, database access or G1 closure is claimed.

Initially implemented against `cc67e18ffd6a6845642170fa358ecc48d2fef38b`.
No new dependency, migration or production backend runtime change. G1 remains open.
This is the existing React 19 / TypeScript / Vite app with plain CSS; Tailwind,
a router, UI kit and query/cache library are not installed or added.

## Component map

```text
App
  useSession: bootstrap / authenticated / guest / error / signing out
  AuthForm: explicit registration and login
  Discovery
    Hackathons: independent bounded catalog pages and selection
    TeamList: scoped cursor pages and refresh
    TeamDetail: canonical summary, disabled future join action
    MyTeam: canonical membership or explicit null empty state
  HealthStatus: preserved liveness check / timeout / retry

api.ts: typed DTOs, runtime validation, fixed relative endpoint functions
useRead: cancellable view-owned reads, sanitized errors, active-session expiry
Feedback: loading, error, manual retry and bounded 429 cooldown
```

The responsive shell uses system fonts, a restrained green/cream palette and
CSS-only decorative geometry. Labels, field hints, skip link, landmarks, live
status/error regions, native buttons, navigation focus and reduced-motion support
are included. No external fonts/images, tracking or fabricated live statistics.
Names are escaped React text. Test accounts/teams exist only in test modules;
production imports none of them. There is no offline/sample-data fallback.

## Journeys and transport

- Initial mount calls GET `/auth/session`. A 401 shows sign-in; other errors keep
  the workspace hidden and offer an explicit session retry. Refresh reconstructs
  identity and CSRF from the server, never browser storage.
- Register POSTs `{username,password,display_name?}` to `/auth/register`.
  A 201 shows confirmation and the sign-in form; it never invents a session or
  automatically logs in. Login POSTs `{username,password}` to `/auth/login` and
  accepts the documented 200 session response. Passwords are uncontrolled form
  fields and are cleared after requests. Client hints follow the existing
  lowercase username and 15–128 Unicode-code-point password policy; server
  validation remains authoritative. Values are not trimmed or normalized.
- Both POSTs use application/json and `X-Merge-Request: 1`. The browser supplies
  Origin automatically. Logout POSTs `{}` with `X-CSRF-Token` from the current
  session and accepts exactly 204. No CSRF header is sent to reads/register/login.
- Cookie ownership is entirely the browser's. Every authenticated request uses
  `credentials: same-origin`, `cache: no-store` and fixed relative URLs. There is
  no Cookie/Authorization/identity header, raw bearer, document.cookie access,
  local/session storage, credential logging or arbitrary HTML rendering.
- Pick a hackathon, explore teams, open details or switch to My Team. All four
  M-010A GET contracts are used without changes. Exact DTO fields/errors are in
  READ_API.md. HTTP 200 `{"team":null}` means no membership, not a missing resource.
  Actual returned counts, size bounds, readiness and public leader are displayed.
- Catalog and team pages always request limit=20. Next uses the returned UUID
  cursor; Previous re-fetches its preceding cursor. Response order is preserved.
  Refresh, hackathon changes and returning from details restart the team list.
  There is no fabricated total count or client-side admission decision.
- Join is clearly disabled with an explanation. No create/join/leave/invite/
  request/approval endpoint is called and no mutation is simulated.

DTO parsing selects documented fields, validates IDs/scope, bounded pages,
count/size/readiness and timestamps. Unknown fields are not retained/rendered.
An absent `team` field is rejected rather than treated as null membership.
Responses with the wrong successful status are rejected. Raw server messages,
HTML and transport exceptions are not shown or logged. Error display uses fixed
client text for 401/403/404/409/422/429/503/network/unexpected responses.

## Session lifetime and failures

Successful login creates a new workspace generation. Logout immediately unmounts
and discards authenticated views before its request completes; only a 204 or 401
confirms the session is gone. Failed/lost logout acknowledgement leaves a private
recovery screen that explicitly says the server session may remain active. Retry
sign-out or check session manually. It never reports false logout success.

Each read owns an AbortController and an active flag. Navigation, refresh,
blocking session checks, scope replacement and logout abort and ignore stale responses, including late 401s
from a previous login. GET 401 unmounts the workspace and requests sign-in. The
advertised absolute expiry clears the in-memory session; the server is still the
authority. Window focus/pageshow and visible visibilitychange revalidate the cookie
without discarding a still-valid matching workspace. Denial, expiry or replacement
invalidates the old scope. This is not immediate cross-tab revocation notification.

Requests have a 20-second cancellation timer; no operation is automatically
resubmitted, including when retryable=true. A transport failure may have followed
a successful register/login/logout, so the UI provides session recovery rather
than assuming rollback. Error metadata is retained only as status/fixed code/
retryability/cooldown. Integer Retry-After seconds are bounded to 1–3600; absent
or malformed 429 headers use a 30-second UI cooldown. Timers stop at expiry and
form switching does not bypass the cooldown. The server throttle remains authority.

## Proxy and safe local checks

Vite now proxies `/api` alongside existing `/auth` and `/health` to
`http://127.0.0.1:8000`. It keeps the established proxy convention, without URL
rewrites, Origin rewriting, CORS or public backend configuration. Frontend calls
must stay relative. Production hosting must route these same paths under the
configured trusted HTTPS origin; Vite's dev proxy is not production hosting.

Historical initial M-011A evidence on Windows, Node 22.15.0/npm 10.9.2, existing
dependencies (the final checkpoint reruns are recorded in PROGRESS.md):

```powershell
Set-Location I:\Merge\frontend
npm run typecheck
npm test
npm run build
npm ls --depth=0
Set-Location I:\Merge\backend
.\.venv\Scripts\python.exe -m pytest -q -m 'not database' --tb=short
.\.venv\Scripts\python.exe -m pip check
Set-Location I:\Merge
.\backend\.venv\Scripts\python.exe scripts/check_local_http.py
```

- Typecheck and production build passed. Final build transformed 36 modules;
  production JS 210.43 kB (65.98 kB gzip), CSS 9.94 kB (3.02 kB gzip). Bundle size
  is not a performance/load result.
- Vitest: **52 passed across three files in 11.83s**, jsdom/component/transport
  tests. Six original health tests remain, now targeting the extracted component.
  New tests exercise registration/login/logout, bootstrap/refresh/expiry,
  unauthorized/denied/rate-limited/unavailable/network states, pagination,
  detail, null/present membership, cancellation, session generations,
  foreground revalidation, labels/focus/text escaping and request contracts.
  Mocked HTTP test fixtures do not prove real PostgreSQL or browser behavior.
- Backend offline: **806 passed, 32 deselected in 20.51s**, one existing
  Starlette/HTTPX warning; pip check: no broken requirements.
- The controlled launcher smoke check passed health, frontend HTML, auth and all
  four read missing-session proxy 401s, followed by upstream outage and recovery.
  Its final run additionally checks preserved allowed/rejected Origin headers.
  Missing-cookie/browser-policy rejection occurs before database dependencies;
  no database or credentials were accessed. It starts/stops only its own children.
- Final static/scope review passed: 22 reviewed files, ten-file production import
  graph excluding tests, no test fixtures in built assets, smoke-script Python
  AST/compile, secret/artifact patterns and `git diff --check`. Entire backend,
  migrations/schema, permission/provisioning scripts, package manifests and
  lockfile remain unchanged. These pattern checks supplement manual review.

Initial TypeScript runs exposed response-narrowing and test-query typing errors;
both were corrected, with no weakened assertions. Review also aligned Unicode
string bounds with the server's code-point policy and added a regression test.
Passing commands above
supersede those intermediate failures. No browser screenshots, Playwright,
real-cookie E2E, load/CI or production HTTPS verification was performed.

## Browser verification still pending

M-011A-R2 implements the retained-account-only guarded test launcher described in
[BROWSER_ACCEPTANCE.md](BROWSER_ACCEPTANCE.md). It includes offline fail-closed
tests and conditional owner startup/shutdown commands. Live reads and scoped
session/throttle writes still require separate owner approval. Registration
acceptance and the deterministic late-response instrument remain pending.

Do not submit these forms to the ordinary development backend in this task.
Its unchanged Settings guard permits only merge_dev; overriding a database name
does not safely retarget it to merge_test. The test host injects both real service
dependencies on one per-connection-guarded Engine at exact revision 0003_auth.
No live startup, credential prompt or PostgreSQL/browser result is claimed.
The existing guarded owner API commands in READ_API.md remain valid backend
evidence, not M-011A browser evidence. No PostgreSQL run was performed by Codex.

Once that safe environment is provided, use its exact configured origin, proxy
and browser-managed cookies, then verify manually without recording credentials:

1. At desktop 1440px and phone 375px/320px widths, check wrapping, scrolling,
   contrast, 200% zoom and loading/empty/error layouts. Tab from the skip link
   through labels, forms, event selection, pages and details. Use Enter/Space;
   confirm visible focus, navigation heading focus and screen-reader feedback.
2. Register a private test account, confirm explicit sign-in, reload to restore
   it, then sign out. Inspect cookie attributes privately; never copy cookie,
   password or CSRF values into reports/screenshots. Verify no credentials/tokens
   in storage, URLs, console, DOM text or logs.
3. Use existing retained authorized fixtures to verify list pages/ties, details,
   membership and `{"team":null}`. No browser mutation is available to create a
   membership. Switch hackathons while throttling the network; stale responses
   must not overwrite the selection.
4. Expire/revoke a test session through the approved harness, then foreground/
   refetch; verify sign-in replaces private views. Drop a response during logout:
   the UI must show uncertainty and session recovery, not confirmed success.
5. Check 403/429 (including cooldown), 503, offline recovery, and backend health
   outage/restart. Disabled join must issue no request. Verify production
   HTTPS/proxy/Origin behavior separately in the approved deployment.

No realtime, roster, team mutation, deep-link routing, invitation/request UI,
matching, new visibility model, authenticated 50-way HTTP acceptance or G1
closure is claimed. XSS in trusted same-origin JavaScript would compromise CSRF
and displayed data; deployment CSP/telemetry/cookie enforcement need real browser
review. Browsers/extensions/password managers may retain form data independently
of application state. Frontend abort does not prove server rollback.

Owner exercise: delay a team response, sign out and sign in again, then release
the old response; explain why its data and 401 cannot change the new workspace.
Change the empty-membership copy without changing its exact null parser.
