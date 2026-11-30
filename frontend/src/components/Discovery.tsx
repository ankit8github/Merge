import { useCallback, useEffect, useLayoutEffect, useRef, useState, useId, type KeyboardEvent } from 'react';
import { api, ApiError, type Hackathon, type Team } from '../api';
import { useRead } from '../hooks/useRead';
import { type TeamCreation } from '../hooks/useTeamCreation';
import CreateTeam from './CreateTeam';
import TeamAdmission from './Admission';
import type { Admission } from '../hooks/useAdmission';
import type { Invitations } from '../hooks/useInvitations';
import { AccountIdCard, InvitationIssuer, InvitationInbox } from './Invitations';
import { useWorkspaceSignal, type WorkspaceSignal } from '../hooks/useWorkspaceSignal';
import { ErrorNotice, Loading } from './Feedback';
import HackathonLookup from './HackathonLookup';
import type { Navigation, UpdateNavigation } from '../hooks/useDiscoveryNavigation';
import type { Lifecycle } from '../hooks/useLifecycle';
import TeamLifecycle, { LifecycleRecovery } from './Lifecycle';
import { ReadInvalidation, useRealtime } from '../hooks/useRealtime';

function Pager({ cursor, next, previous, advance }: { cursor: string | null; next: string | null; previous: () => void; advance: () => void }) {
  return <nav className="pagination" aria-label="Pagination">
    <button className="button secondary" disabled={!cursor} onClick={previous}>Previous page</button>
    <button className="button secondary" disabled={!next} onClick={advance}>Next page <span aria-hidden="true">→</span></button>
  </nav>;
}
function usePage(history: (string | null)[], setHistory: (history: (string | null)[], push?: boolean) => void) {
  return { cursor: history[history.length - 1], reset: () => setHistory([null], false),
    previous: () => { if (history.length > 1) setHistory(history.slice(0, -1)); },
    advance: (next: string | null) => { if (next) setHistory([...history, next]); } };
}
function Hackathons({ selected, choose, onExpired, page }: { selected: Hackathon | null; choose: (item: Hackathon) => void; onExpired: () => void; page: ReturnType<typeof usePage> }) {
  const load = useCallback((signal: AbortSignal) => api.hackathons(page.cursor, signal), [page.cursor]);
  const { state, retry } = useRead(load, onExpired);
  return <aside className="panel hackathons" aria-labelledby="hackathons-title">
    <div className="section-top"><h2 id="hackathons-title">Hackathons</h2><button className="text-button" onClick={() => { page.reset(); retry(); }}>Refresh</button></div>
    <p className="muted">Choose your next challenge.</p>
    {state.status === 'loading' && <Loading>Loading hackathons…</Loading>}
    {state.status === 'error' && <ErrorNotice error={state.error} retry={retry} />}
    {state.status === 'success' && <>
      {!state.data.items.length && <p className="empty">No hackathons on this page yet. Check back soon.</p>}
      <ul className="hackathon-list">{state.data.items.map(item => <li key={item.id}>
        <button aria-pressed={selected?.id === item.id} onClick={() => choose(item)}>
          <span className="event-icon" aria-hidden="true">↗</span><span><strong>{item.name}</strong><small>{item.min_team_size}–{item.max_team_size} per team</small></span>
        </button>
      </li>)}</ul>
      <Pager cursor={page.cursor} next={state.data.next_cursor} previous={page.previous} advance={() => page.advance(state.data.next_cursor)} />
    </>}
    <details className="uuid-lookup"><summary>Look up a hackathon UUID</summary><HackathonLookup choose={choose} onExpired={onExpired} /></details>
  </aside>;
}
export function TeamSummary({ team }: { team: Team }) {
  return <>
    <div className="section-top"><span className={`badge ${team.readiness}`}>{team.readiness === 'ready' ? 'Ready' : 'Forming'}</span><span className="muted">{team.member_count}/{team.max_team_size} members</span></div>
    <h3>{team.name}</h3>
    <div className="capacity" role="img" aria-label={`${team.member_count} of ${team.max_team_size} places filled`}><span style={{ width: `${100 * team.member_count / team.max_team_size}%` }} /></div>
    <p className="muted">Team size {team.min_team_size}–{team.max_team_size}</p>
    <div className="leader"><span className="avatar" aria-hidden="true">{Array.from(team.leader.display_name)[0]}</span><span><small>Team leader</small><strong>{team.leader.display_name}</strong></span></div>
  </>;
}
function TeamList({ hackathon, open, onExpired, page }: { hackathon: Hackathon; open: (id: string) => void; onExpired: () => void; page: ReturnType<typeof usePage> }) {
  const load = useCallback((signal: AbortSignal) => api.teams(hackathon.id, page.cursor, signal), [hackathon.id, page.cursor]);
  const { state, retry } = useRead(load, onExpired);
  return <>
    <div className="section-top"><div><span className="eyebrow">DISCOVER THE POSSIBILITIES</span><h2>Find your team</h2></div>
      <button className="button secondary" onClick={() => { page.reset(); retry(); }}>Refresh teams</button></div>
    <p className="muted">Explore teams in {hackathon.name}. A good connection starts here.</p>
    {state.status === 'loading' && <Loading>Loading teams…</Loading>}
    {state.status === 'error' && <><ErrorNotice error={state.error} retry={retry} /><button className="text-button" onClick={() => { page.reset(); retry(); }}>Restart from first page</button></>}
    {state.status === 'success' && <>
      {!state.data.items.length && <div className="panel empty"><h3>A little quiet here.</h3><p>No teams on this page. Refresh or check another hackathon.</p></div>}
      <div className="team-grid">{state.data.items.map(team => <article className="panel team-card" key={team.id}>
        <TeamSummary team={team} /><button className="button secondary full" onClick={() => open(team.id)}>View {team.name}<span aria-hidden="true">↗</span></button>
      </article>)}</div>
      <Pager cursor={page.cursor} next={state.data.next_cursor} previous={page.previous} advance={() => page.advance(state.data.next_cursor)} />
    </>}
    <p className="fine-print">Counts reflect the latest fetched snapshot. Open a team to request membership or review requests.</p>
  </>;
}
type TeamTab = 'members' | 'requests' | 'invite';
const teamTabs: { key: TeamTab; label: string }[] = [
  { key: 'members', label: 'Members' }, { key: 'requests', label: 'Join requests' }, { key: 'invite', label: 'Find & Invite' },
];
function commandLabel(commands: readonly ({ status: string; uncertain?: boolean; error?: unknown } | null)[]) {
  if (commands.some(command => command?.status === 'pending')) return 'Pending';
  if (commands.some(command => command?.uncertain)) return 'Needs recovery';
  if (commands.some(command => command?.error)) return 'Check result';
  if (commands.some(command => command?.status === 'success')) return 'Confirmed';
  return null;
}
function TeamDetail({ hackathon, id, back, onExpired, admission, invitations, lifecycle, membership, restore, workspace, tab, setTab }: {
  hackathon: Hackathon; id: string; back: () => void; onExpired: () => void; admission: Admission;
  tab: TeamTab; setTab: (tab: TeamTab) => void;
  membership: ReturnType<typeof useRead<Team | null>>; restore: () => void;
  invitations: Invitations;
  lifecycle: Lifecycle;
  workspace: WorkspaceSignal;
}) {
  const load = useCallback((signal: AbortSignal) => api.team(hackathon.id, id, signal), [hackathon.id, id]);
  const { state, retry } = useRead(load, onExpired);
  const heading = useRef<HTMLHeadingElement>(null);
  const focused = useRef(false);
  const tabsId = useId();
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const tabList = useRef<HTMLDivElement>(null);
  const statuses = {
    members: commandLabel(lifecycle.commands(hackathon.id).filter(command => command.team === id)),
    requests: commandLabel([admission.operation(hackathon.id, id), ...admission.decisions(hackathon.id, id)]),
    invite: commandLabel([invitations.operation('issue', hackathon.id, id)]),
  };
  function selectTab(index: number) {
    setTab(teamTabs[index].key);
    tabButtons.current[index]?.focus({ preventScroll: true });
    tabList.current?.scrollIntoView?.({ block: 'nearest' });
  }
  function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' ? (index + 1) % teamTabs.length : event.key === 'ArrowLeft' ? (index + teamTabs.length - 1) % teamTabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? teamTabs.length - 1 : null;
    if (next !== null) { event.preventDefault(); selectTab(next); }
  }
  // Set initial detail focus before paint; a deferred passive effect must not
  // steal focus after the user has already interacted with an invitation form.
  useLayoutEffect(() => { if (state.status === 'success' && !focused.current) { focused.current = true; heading.current?.focus(); } }, [state.status]);
  return <><button className="text-button back" onClick={back}>← Back to teams</button><h2 tabIndex={-1} ref={heading}>Team details</h2>
    {state.status === 'loading' && <Loading>Loading team details…</Loading>}
    {state.status === 'error' && <ErrorNotice error={state.error} retry={retry} />}
    {state.status === 'success' && <article className="panel detail-card team-detail"><TeamSummary team={state.data} />
      <dl><dt>Hackathon</dt><dd>{hackathon.name}</dd><dt>Created</dt><dd>{new Date(state.data.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}</dd></dl>
      <div ref={tabList} role="tablist" className="team-panel-nav" aria-label="Team management">
        {teamTabs.map((item, index) => <button key={item.key} ref={element => { tabButtons.current[index] = element; }} type="button" role="tab" id={`${tabsId}-${item.key}-tab`}
          aria-label={item.label} aria-selected={tab === item.key} aria-controls={`${tabsId}-${item.key}-panel`} aria-describedby={statuses[item.key] ? `${tabsId}-${item.key}-status` : undefined}
          tabIndex={tab === item.key ? 0 : -1} onKeyDown={event => tabKey(event, index)} onClick={() => selectTab(index)}>
          {item.label}{statuses[item.key] && <small id={`${tabsId}-${item.key}-status`}>{statuses[item.key]}</small>}
        </button>)}
      </div>
      <section id={`${tabsId}-members-panel`} role="tabpanel" tabIndex={0} className="team-workspace-panel" aria-labelledby={`${tabsId}-members-tab`} hidden={tab !== 'members'}>
        <h3>Members</h3>
        {membership.state.status === 'success' && membership.state.data?.id === state.data.id
          ? <TeamLifecycle team={state.data} lifecycle={lifecycle} workspace={workspace} onExpired={onExpired} />
          : <p className="muted">Membership controls are available to verified members of this team.</p>}
      </section>
      <section id={`${tabsId}-requests-panel`} role="tabpanel" tabIndex={0} className="team-workspace-panel" aria-labelledby={`${tabsId}-requests-tab`} hidden={tab !== 'requests'}>
        <h3>Join requests</h3><TeamAdmission team={state.data} admission={admission} membership={membership} restore={restore} onExpired={onExpired} workspace={workspace} />
      </section>
      <section id={`${tabsId}-invite-panel`} role="tabpanel" tabIndex={0} className="team-workspace-panel" aria-labelledby={`${tabsId}-invite-tab`} hidden={tab !== 'invite'}>
        <h3>Find &amp; Invite</h3><InvitationIssuer team={state.data} invitations={invitations} restore={restore} workspace={workspace} onExpired={onExpired} />
        {state.data.leader.user_id !== invitations.actor && <p className="muted">The current team leader can find teammates and issue invitations.</p>}
      </section>
    </article>}
  </>;
}
function MyTeam({ hackathon, membership, open }: { hackathon: Hackathon; membership: ReturnType<typeof useRead<Team | null>>; open: (id: string) => void }) {
  const { state, retry } = membership;
  return <><div className="section-top"><div><span className="eyebrow">YOUR CORNER OF THE COMMUNITY</span><h2>My team</h2></div><button className="button secondary" onClick={retry}>Refresh membership</button></div>
    <p className="muted">Your current membership in {hackathon.name}.</p>
    {state.status === 'loading' && <Loading>Loading your team…</Loading>}
    {state.status === 'error' && <ErrorNotice error={state.error} retry={retry} />}
    {state.status === 'success' && (state.data === null ? <div className="panel empty"><span className="empty-symbol" aria-hidden="true">↗</span><h3>Your next chapter is open.</h3><p>You haven’t joined a team in this hackathon.</p><p className="muted">Create your own team or browse the community.</p></div> : <article className="panel detail-card"><TeamSummary team={state.data} /><button className="button secondary" onClick={() => { if (state.status === 'success' && state.data) open(state.data.id); }}>Open team and requests</button></article>)}
  </>;
}

function SelectedWorkspace({ hackathon, view, detail, creation, admission, invitations, lifecycle, restore, onExpired, open, back, page, sessionSignal }: {
  hackathon: Hackathon; view: 'discover' | 'mine' | 'invitations'; detail: string | null; creation: TeamCreation;
  admission: Admission; invitations: Invitations;
  lifecycle: Lifecycle;
  restore: () => void; onExpired: () => void; open: (id: string) => void; back: () => void;
  page: ReturnType<typeof usePage>;
  sessionSignal: AbortSignal;
}) {
  const realtime = useRealtime(hackathon.id, lifecycle.actor, sessionSignal, onExpired);
  const creationWorkspace = useWorkspaceSignal(hackathon.id);
  const commandWorkspace = useWorkspaceSignal(`${view}:${detail ?? ''}`);
  const operation = creation.operation(hackathon.id);
  // Presentation selection survives the existing canonical mutation-revision key.
  // The keyed read/mutation workspace and its ownership tokens remain unchanged.
  const [selectedTab, setSelectedTab] = useState<{ team: string | null; tab: TeamTab }>({ team: null, tab: 'members' });
  const [creationOpen, setCreationOpen] = useState(false);
  const creationId = useId();
  const creationPanel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (creationOpen) { creationPanel.current?.focus({ preventScroll: true }); creationPanel.current?.scrollIntoView?.({ block: 'start' }); }
  }, [creationOpen]);
  const creationStatus = operation?.status === 'pending' ? 'Creation pending' : operation?.uncertain ? 'Creation needs recovery' : operation?.status === 'success' ? 'Creation confirmed' : operation?.status === 'assigned' ? 'Already assigned to a team' : operation?.error ? 'Check creation result' : null;
  const revision = `${operation?.status === 'success' || operation?.status === 'assigned' ? operation.key : ''}:${admission.revision(hackathon.id)}:${invitations.revision(hackathon.id)}:${lifecycle.revision(hackathon.id)}`;
  const lastRevision = useRef(revision);
  useEffect(() => {
    if (lastRevision.current !== revision) { lastRevision.current = revision; if (page.cursor !== null) page.reset(); }
  }, [revision, page]);
  const load = useCallback((signal: AbortSignal) => api.myTeam(hackathon.id, signal), [hackathon.id, revision]);
  const membership = useRead(load, onExpired, realtime.revision);
  return <ReadInvalidation.Provider value={realtime.revision}>
    <p className="fine-print" role="status">{realtime.status === 'connected' ? 'Live updates connected.' :
      realtime.status === 'connecting' ? 'Connecting live updates…' : realtime.status === 'reconnecting' ? 'Live updates reconnecting. Manual refresh is available.' : 'Live updates unavailable. Use manual refresh.'}</p>
    <div className="workspace-tools"><button className="button secondary" aria-expanded={creationOpen} aria-controls={creationId} onClick={() => setCreationOpen(value => !value)}>{creationOpen ? 'Hide team creation' : 'Create a team'}</button>
      {creationStatus && <span role="status" className={operation?.uncertain ? 'creation-status unresolved' : 'creation-status'}>{creationStatus}{operation?.uncertain ? '. Open team creation to retry only the original request.' : ''}</span>}
    </div>
    <LifecycleRecovery lifecycle={lifecycle} hackathon={hackathon.id} workspace={creationWorkspace} />
    <div key={`${view}:${detail ?? ''}:${revision}`}>
      {view === 'mine' ? <MyTeam hackathon={hackathon} membership={membership} open={id => { setSelectedTab({ team: id, tab: 'requests' }); open(id); }} />
        : view === 'invitations' ? <InvitationInbox hackathon={hackathon} invitations={invitations} membership={membership} restore={restore} onExpired={onExpired} open={open} workspace={commandWorkspace} />
        : detail ? <TeamDetail hackathon={hackathon} id={detail} tab={selectedTab.team === detail ? selectedTab.tab : 'members'} setTab={tab => setSelectedTab({ team: detail, tab })} onExpired={onExpired} back={back} admission={admission} invitations={invitations} lifecycle={lifecycle} membership={membership} restore={restore} workspace={commandWorkspace} />
        : <TeamList hackathon={hackathon} onExpired={onExpired} open={open} page={page} />}
    </div>
    <div id={creationId} ref={creationPanel} tabIndex={-1} role="region" aria-label="Team creation" className="workspace-creation" hidden={!creationOpen}><CreateTeam hackathon={hackathon} creation={creation} membership={membership} restore={restore} workspace={creationWorkspace} /></div>
  </ReadInvalidation.Provider>;
}

export default function Discovery({ onExpired, creation, admission, invitations, lifecycle, restore, navigation: nav, updateNavigation: update, sessionSignal }: { onExpired: () => void; creation: TeamCreation; admission: Admission; invitations: Invitations; lifecycle: Lifecycle; restore: () => void; navigation: Navigation; updateNavigation: UpdateNavigation; sessionSignal: AbortSignal }) {
  const [selected, setSelected] = useState<Hackathon | null>(null);
  const { view, detail } = nav;
  const [restoreError, setRestoreError] = useState<ApiError | null>(null);
  const [attempt, setAttempt] = useState(0);
  const selectedId = selected?.id;
  const wanted = nav.hackathon;
  const catalogPage = usePage(nav.catalog, (catalog, push) => update(current => ({ ...current, catalog }), push));
  const teamPage = usePage(nav.teams, (teams, push) => update(current => ({ ...current, teams }), push));
  useEffect(() => {
    if (!wanted || selectedId === wanted) return;
    const controller = new AbortController();
    setRestoreError(null);
    void (async () => {
      const item = await api.lookupHackathon(wanted, controller.signal);
      if (!item) throw new ApiError(404, 'hackathon_not_found');
      // Catalog metadata alone does not authorize scoped reads (notably in the
      // guarded host). Do not mount mutation forms from a persisted hint.
      await api.myTeam(wanted, controller.signal);
      if (!controller.signal.aborted) setSelected(item);
    })().catch((error: ApiError) => {
      if (controller.signal.aborted) return;
      if (error.status === 401) onExpired();
      else {
        setRestoreError(error);
        if (error.status === 403 || error.status === 404) update(current => ({ ...current, hackathon: null, teams: [null], view: 'discover', detail: null }), false);
      }
    });
    return () => controller.abort();
    // View/cursor changes do not restart the same scoped verification.
  }, [wanted, selectedId, attempt, onExpired, update]);
  const active = selected?.id === wanted ? selected : null;
  const heading = useRef<HTMLHeadingElement>(null);
  const [navigation, setNavigation] = useState(0);
  useEffect(() => { if (navigation) heading.current?.focus(); }, [navigation]);
  const navigate = (next: 'discover' | 'mine' | 'invitations') => { update(current => ({ ...current, view: next, detail: null })); setNavigation(old => old + 1); };
  return <>
    <section className="page-heading"><div><p className="eyebrow">A PLACE TO BUILD TOGETHER</p><h1 ref={heading} tabIndex={-1}>{active?.name ?? 'Your next great team starts here.'}</h1><p className="muted">Discover people. Share a challenge. Make something matter.</p></div><span className="read-only-label">Build your team</span></section>
    <nav className="view-nav" aria-label="Workspace"><button aria-current={view === 'discover' ? 'page' : undefined} onClick={() => navigate('discover')}>Discover teams</button><button aria-current={view === 'mine' ? 'page' : undefined} onClick={() => navigate('mine')}>My team</button><button aria-current={view === 'invitations' ? 'page' : undefined} onClick={() => navigate('invitations')}>Invitations</button></nav>
    <div className="workspace"><Hackathons selected={active} onExpired={onExpired} page={catalogPage} choose={item => { setRestoreError(null); setSelected(item); update(current => ({ ...current, hackathon: item.id, teams: [null], view: 'discover', detail: null })); setNavigation(old => old + 1); }} />
      <section className="discovery-content" aria-label="Team workspace" key={wanted}>
        {!active ? <>{restoreError ? <ErrorNotice error={restoreError} retry={wanted ? () => setAttempt(old => old + 1) : undefined} /> : wanted ? <Loading>Restoring hackathon access…</Loading> : <>
            <div className="workspace-tools"><details className="panel creation-prerequisite"><summary>Create a team</summary><p>Choose a hackathon before creating a team.</p><button className="text-button" onClick={() => navigate('discover')}>Go to Discover teams</button></details></div>
            {view === 'invitations' && <AccountIdCard actor={invitations.actor} />}
            <div className="panel empty">
              <h2>{view === 'discover' ? 'Choose a hackathon.' : view === 'mine' ? 'No hackathon selected' : 'Your invitations'}</h2>
              <p>{view === 'mine' ? 'Choose a hackathon to view your team and manage its members.' : view === 'invitations' ? 'Choose a hackathon to view your invitations. Invitations are specific to each hackathon.' : 'Pick a hackathon to explore its teams.'}</p>
              {view !== 'discover' && <button className="button secondary" onClick={() => navigate('discover')}>Go to Discover teams</button>}
            </div>
          </>}</>
          : <SelectedWorkspace hackathon={active} view={view} detail={detail} creation={creation} admission={admission} invitations={invitations} lifecycle={lifecycle} restore={restore} onExpired={onExpired} page={teamPage} sessionSignal={sessionSignal}
              back={() => { update(current => ({ ...current, detail: null })); setNavigation(old => old + 1); }} open={id => { update(current => ({ ...current, view: 'discover', detail: id })); setNavigation(old => old + 1); }} />}
      </section>
    </div>
  </>;
}
