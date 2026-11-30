import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import App from './App';
import { api, ApiError, type Profile, type JoinRequest, type Team } from './api';
import { created, H1, hackathon, invitation, json, session, T1, team, U1 } from './test/fixtures';
const U2 = '00000000-0000-0000-0000-000000000022';
const R1 = '00000000-0000-0000-0000-000000000031', R2 = '00000000-0000-0000-0000-000000000032';
const saved = (): Profile => ({ ...session().identity, display_name: 'Builder', skills: ['data-science'], timezone: 'Asia/Calcutta', discoverable: true, version: 4 });
function deferred<T>() { let resolve!: (value: T) => void, reject!: (error: Error) => void; const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; }
function setup(member: Team | null = team()) {
  vi.spyOn(api, 'session').mockResolvedValue(session());
  vi.spyOn(api, 'hackathons').mockResolvedValue({ items: [hackathon()], next_cursor: null });
  vi.spyOn(api, 'teams').mockResolvedValue({ items: [team()], next_cursor: null });
  vi.spyOn(api, 'team').mockResolvedValue(team());
  vi.spyOn(api, 'myTeam').mockResolvedValue(member);
  vi.spyOn(api, 'pendingRequests').mockResolvedValue({ items: [], next_cursor: null });
  vi.spyOn(api, 'ownRequest').mockResolvedValue(null);
  vi.spyOn(api, 'members').mockResolvedValue({ items: [{ user_id: U2, display_name: 'Sam', joined_at: team().created_at }], next_cursor: null });
  vi.spyOn(api, 'profile').mockResolvedValue(saved());
  vi.spyOn(api, 'profileTimezones').mockResolvedValue(['Asia/Calcutta', 'UTC']);
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(json({ status: 'ok' }))));
}
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
async function choose() { fireEvent.click(await screen.findByRole('button', { name: /Test Challenge/ })); await screen.findByRole('button', { name: /View Test Team Alpha/ }); }
async function detail() { render(<App />); await choose(); fireEvent.click(screen.getByRole('button', { name: /View Test Team Alpha/ })); await screen.findByRole('tablist', { name: 'Team management' }); }
const tab = (name: string) => screen.getByRole('tab', { name });
const select = (name: string) => fireEvent.click(tab(name));

it('puts Profile in the account header, loads only its summary on entry and keeps the editor collapsed', async () => {
  setup(); render(<App />); await screen.findByRole('button', { name: 'Profile' });
  expect(screen.queryByRole('region', { name: 'Matching profile' })).toBeNull();
  expect(api.profile).not.toHaveBeenCalled(); expect(api.profileTimezones).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Profile' }));
  const heading = screen.getByRole('heading', { name: 'My profile' }); expect(document.activeElement).toBe(heading);
  await screen.findByRole('region', { name: 'Saved profile summary' });
  expect(screen.getByText('data science')).toBeTruthy(); expect(screen.getByText('Time zone: Asia/Calcutta')).toBeTruthy();
  expect(screen.queryByRole('form', { name: 'Edit matching profile' })).toBeNull();
  expect(api.profileTimezones).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' })); await screen.findByLabelText('Skills');
  expect(screen.queryByText('Saved time zone: Asia/Calcutta')).toBeNull();
  expect(screen.getByText('Selected time zone: Calcutta \u2014 Asia/Calcutta')).toBeTruthy();
});

it('retains profile draft, timezone search and workspace selection through account close and reopen', async () => {
  setup(); render(<App />); await choose();
  const workspace = screen.getByRole('region', { name: 'Team workspace' });
  fireEvent.click(screen.getByRole('button', { name: 'Profile' })); await screen.findByText('data science');
  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
  const skills = await screen.findByLabelText('Skills') as HTMLInputElement;
  fireEvent.change(skills, { target: { value: 'Unsaved skill' } });
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'unselected search' } });
  fireEvent.click(screen.getByRole('button', { name: 'Back to workspace' }));
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Profile' }));
  expect(screen.getByRole('region', { name: 'Team workspace' })).toBe(workspace);
  fireEvent.click(screen.getByRole('button', { name: 'Profile' }));
  expect(screen.getByLabelText('Skills')).toBe(skills); expect(skills.value).toBe('Unsaved skill');
  expect((screen.getByRole('combobox') as HTMLInputElement).value).toBe('unselected search');
  expect(api.profile).toHaveBeenCalledTimes(1); expect(api.teams).toHaveBeenCalledTimes(1);
});

it.each(['unknown', 'conflict'])('preserves an in-flight profile save and %s recovery after the account surface closes', async kind => {
  setup(); const pending = deferred<Profile>(); const save = vi.spyOn(api, 'saveProfile').mockReturnValue(pending.promise);
  render(<App />); fireEvent.click(await screen.findByRole('button', { name: 'Profile' })); await screen.findByText('data science');
  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' })); await screen.findByRole('combobox');
  await waitFor(() => expect(api.profileTimezones).toHaveBeenCalledTimes(1));
  fireEvent.click(screen.getByRole('button', { name: 'Save profile' })); expect(save).toHaveBeenCalledTimes(1);
  const signal = save.mock.calls[0][3]!;
  fireEvent.click(screen.getByRole('button', { name: 'Back to workspace' })); expect(signal.aborted).toBe(false);
  await act(async () => pending.reject(kind === 'unknown' ? new ApiError() : new ApiError(409, 'profile_changed')));
  fireEvent.click(screen.getByRole('button', { name: 'Profile' }));
  await screen.findByText(/Reload your profile before editing again/);
  expect(save).toHaveBeenCalledTimes(1); expect((screen.getByRole('button', { name: 'Save profile' }) as HTMLButtonElement).matches(':disabled')).toBe(true);
});

it('uses one accessible mounted panel, roving keyboard tabs and no extra reads or history on selection', async () => {
  setup(); await detail();
  const members = screen.getByRole('tabpanel', { name: 'Members' });
  const requests = tab('Join requests'), invite = tab('Find & Invite');
  expect(tab('Members').getAttribute('aria-selected')).toBe('true');
  expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  const history = window.history.length, reads = vi.mocked(api.pendingRequests).mock.calls.length;
  tab('Members').focus(); fireEvent.keyDown(tab('Members'), { key: 'ArrowRight' });
  expect(document.activeElement).toBe(requests); expect(requests.getAttribute('aria-selected')).toBe('true');
  expect(screen.getByRole('tabpanel', { name: 'Join requests' }).id).toBe(requests.getAttribute('aria-controls'));
  expect(members.isConnected).toBe(true); expect(members.hidden).toBe(true);
  fireEvent.keyDown(requests, { key: 'End' }); expect(document.activeElement).toBe(invite);
  expect(screen.getByRole('tabpanel', { name: 'Find & Invite' }).getAttribute('aria-labelledby')).toBe(invite.id);
  const input = screen.getByLabelText('Recipient account UUID') as HTMLInputElement; fireEvent.change(input, { target: { value: U2 } });
  fireEvent.keyDown(invite, { key: 'Home' }); expect(document.activeElement).toBe(tab('Members'));
  expect(screen.queryByRole('button', { name: 'Issue invitation' })).toBeNull(); expect(input.isConnected).toBe(true);
  select('Find & Invite'); expect(screen.getByLabelText('Recipient account UUID')).toBe(input); expect(input.value).toBe(U2);
  expect(api.pendingRequests).toHaveBeenCalledTimes(reads); expect(window.history.length).toBe(history);
});

it('retains removal confirmation across hidden panels and returns Cancel focus to its original trigger', async () => {
  setup(); await detail(); fireEvent.click(screen.getByRole('button', { name: 'Manage membership' }));
  const remove = await screen.findByRole('button', { name: 'Remove Sam' }); fireEvent.click(remove);
  const confirm = screen.getByRole('button', { name: 'Confirm removal' });
  select('Find & Invite'); expect(screen.queryByRole('button', { name: 'Confirm removal' })).toBeNull(); expect(confirm.isConnected).toBe(true);
  select('Members'); expect(screen.getByRole('button', { name: 'Confirm removal' })).toBe(confirm);
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' })); expect(document.activeElement).toBe(remove);
});

it('announces hidden pending and uncertain issuance, retaining the same key for explicit recovery', async () => {
  setup(); const pending = deferred<ReturnType<typeof invitation>>();
  const issue = vi.spyOn(api, 'issueInvitation').mockReturnValueOnce(pending.promise).mockResolvedValue(invitation({ issued_by: U1, recipient_id: U2 }));
  await detail(); select('Find & Invite'); fireEvent.change(screen.getByLabelText('Recipient account UUID'), { target: { value: U2 } });
  fireEvent.click(screen.getByRole('button', { name: 'Issue invitation' })); select('Members');
  expect(within(tab('Find & Invite')).getByText('Pending')).toBeTruthy(); expect(issue.mock.calls[0][5]!.aborted).toBe(false);
  await act(async () => pending.reject(new ApiError()));
  expect(within(tab('Find & Invite')).getByText('Needs recovery')).toBeTruthy(); expect(issue).toHaveBeenCalledTimes(1);
  select('Find & Invite'); fireEvent.click(screen.getByRole('button', { name: 'Retry original invitation' }));
  await screen.findByText(/Invitation issuance confirmed/);
  expect(issue.mock.calls[1][3]).toBe(issue.mock.calls[0][3]); expect(issue.mock.calls[1][2]).toBe(U2);
});

it('retains request cursor and a hidden uncertain decision without replaying it', async () => {
  setup(); const row = (id: string) => ({ id, hackathon_id: H1, team_id: T1, requester_id: U2, status: 'pending' as const, created_at: team().created_at, resolved_at: null, requester_display_name: undefined, requester_username: undefined });
  vi.mocked(api.pendingRequests).mockResolvedValueOnce({ items: [row(R1)], next_cursor: R1 }).mockResolvedValue({ items: [row(R2)], next_cursor: null });
  const pending = deferred<JoinRequest>(); const decision = vi.spyOn(api, 'decideRequest').mockReturnValue(pending.promise);
  await detail(); select('Join requests'); fireEvent.click(screen.getByRole('button', { name: 'Next requests' }));
  const approve = await screen.findByRole('button', { name: 'Approve applicant ' + U2 }); fireEvent.click(approve); select('Members');
  expect(within(tab('Join requests')).getByText('Pending')).toBeTruthy();
  await act(async () => pending.reject(new ApiError())); expect(within(tab('Join requests')).getByText('Needs recovery')).toBeTruthy();
  select('Join requests'); await screen.findByRole('button', { name: 'Retry original approval' });
  expect(api.pendingRequests).toHaveBeenCalledTimes(2); expect(vi.mocked(api.pendingRequests).mock.calls[1][2]).toBe(R1); expect(decision).toHaveBeenCalledTimes(1);
});

it('keeps creation secondary with a visible closed-form recovery indicator and the original key/name', async () => {
  setup(null); const pending = deferred<Awaited<ReturnType<typeof api.createTeam>>>(); const create = vi.spyOn(api, 'createTeam').mockReturnValueOnce(pending.promise).mockResolvedValue({ schema_version: 1, data: { ...created().data, member_count: 1, team_version: 1 } });
  render(<App />); await choose(); expect(screen.queryByRole('form', { name: 'Create team' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Create a team' })); const input = screen.getByLabelText('Team name') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'Original name' } }); fireEvent.click(screen.getByRole('button', { name: 'Create team' }));
  fireEvent.click(screen.getByRole('button', { name: 'Hide team creation' })); expect(screen.getByText('Creation pending')).toBeTruthy(); expect(create.mock.calls[0][4]!.aborted).toBe(false);
  await act(async () => pending.reject(new ApiError())); expect(screen.getByText(/Creation needs recovery/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Create a team' })); expect(screen.getByLabelText('Team name')).toBe(input); expect(input.value).toBe('Original name');
  fireEvent.click(screen.getByRole('button', { name: 'Retry original request' })); await screen.findByText(/Team creation confirmed/);
  expect(create.mock.calls[1][2]).toBe(create.mock.calls[0][2]); expect(create.mock.calls[1][1]).toEqual({ name: 'Original name' });
});

it('keeps exact UUID lookup secondary and retains its input on collapse without issuing reads', async () => {
  setup(); render(<App />); await screen.findByRole('button', { name: /Test Challenge/ });
  const lookup = vi.spyOn(api, 'lookupHackathon');
  expect((screen.getByText('Look up a hackathon UUID', { selector: 'summary' }).parentElement as HTMLDetailsElement).open).toBe(false);
  const toggle = screen.getByText('Look up a hackathon UUID', { selector: 'summary' }); fireEvent.click(toggle);
  const input = screen.getByLabelText('Hackathon UUID') as HTMLInputElement; fireEvent.change(input, { target: { value: H1 } });
  fireEvent.click(toggle); fireEvent.click(toggle); expect(screen.getByLabelText('Hackathon UUID')).toBe(input); expect(input.value).toBe(H1); expect(lookup).not.toHaveBeenCalled();
});

it('keeps leader-only data and controls absent for another member across all tabs', async () => {
  setup(); vi.mocked(api.team).mockResolvedValue({ ...team(), leader: { user_id: U2, display_name: 'Sam' } });
  const suggestions = vi.spyOn(api, 'suggestions'); await detail();
  select('Find & Invite'); expect(screen.queryByRole('button', { name: 'Find teammates' })).toBeNull(); expect(screen.queryByLabelText('Recipient account UUID')).toBeNull();
  select('Join requests'); await screen.findByRole('heading', { name: 'Your join request' }); expect(api.pendingRequests).not.toHaveBeenCalled(); expect(suggestions).not.toHaveBeenCalled();
});
