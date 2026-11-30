import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import App from './App';
import { api, ApiError, type Profile } from './api';
import ProfilePanel from './components/Profile';
import { AccountIdCard } from './components/Invitations';
import { hackathon, invitation, json, session, team, U1 } from './test/fixtures';

const U2 = '00000000-0000-0000-0000-000000000022';
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('summarizes saved profile separately from the retained unsaved editor', async () => {
  const saved: Profile = { ...session().identity, display_name: 'Builder', skills: ['data-science'], timezone: 'Asia/Calcutta', discoverable: true, version: 4 };
  const get = vi.spyOn(api, 'profile').mockResolvedValue(saved);
  vi.spyOn(api, 'profileTimezones').mockResolvedValue(['Asia/Calcutta']);
  const save = vi.spyOn(api, 'saveProfile');
  render(<ProfilePanel session={session()} signal={new AbortController().signal} onExpired={vi.fn()} />);
  expect(get).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
  const skills = await screen.findByLabelText('Skills') as HTMLInputElement;
  const summary = screen.getByLabelText('Saved profile summary');
  expect(within(summary).getByText('data science')).toBeTruthy();
  expect(within(summary).getByText('Time zone: Asia/Calcutta')).toBeTruthy();
  expect(screen.getByText('Discoverable')).toBeTruthy();
  fireEvent.change(skills, { target: { value: 'unsaved' } });
  fireEvent.click(screen.getByRole('button', { name: 'Close editor' }));
  expect(within(summary).getByText('data science')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
  expect(screen.getByLabelText('Skills')).toBe(skills); expect(skills.value).toBe('unsaved');
  expect(get).toHaveBeenCalledTimes(1); expect(save).not.toHaveBeenCalled();
});

it('copies the full public account UUID and reports success', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } as unknown as Clipboard });
  render(<AccountIdCard actor={U1} />);
  expect(screen.getByLabelText('Account UUID').textContent).toBe(U1);
  fireEvent.click(screen.getByRole('button', { name: 'Copy account ID' }));
  await screen.findByText('Account ID copied.'); expect(writeText).toHaveBeenCalledExactlyOnceWith(U1);
});

it.each(['unavailable', 'denied'])('provides manual copy feedback when clipboard is %s', async kind => {
  vi.stubGlobal('navigator', { clipboard: kind === 'unavailable' ? undefined! : { writeText: vi.fn().mockRejectedValue(new Error('denied')) } as unknown as Clipboard });
  render(<AccountIdCard actor={U1} />); fireEvent.click(screen.getByRole('button', { name: 'Copy account ID' }));
  await screen.findByText('Could not copy account ID. Select and copy the full ID below.');
  expect(screen.getByLabelText('Account UUID').textContent).toBe(U1);
});

it('fences delayed clipboard feedback after account replacement and prevents duplicate clicks', async () => {
  let resolve!: () => void;
  const writeText = vi.fn(() => new Promise<void>(done => { resolve = done; }));
  vi.stubGlobal('navigator', { clipboard: { writeText } as unknown as Clipboard });
  const { rerender } = render(<AccountIdCard actor={U1} />);
  const button = screen.getByRole('button', { name: 'Copy account ID' }); fireEvent.click(button); fireEvent.click(button);
  expect(writeText).toHaveBeenCalledTimes(1);
  rerender(<AccountIdCard actor={U2} />); await act(async () => resolve());
  expect(screen.queryByText('Account ID copied.')).toBeNull(); expect(screen.getByLabelText('Account UUID').textContent).toBe(U2);
});

function workspace() {
  vi.spyOn(api, 'session').mockResolvedValue(session());
  vi.spyOn(api, 'hackathons').mockResolvedValue({ items: [hackathon()], next_cursor: null });
  vi.spyOn(api, 'teams').mockResolvedValue({ items: [team()], next_cursor: null });
  vi.spyOn(api, 'myTeam').mockResolvedValue(team());
  vi.spyOn(api, 'team').mockResolvedValue(team());
  vi.spyOn(api, 'members').mockResolvedValue({ items: [{ user_id: U1, display_name: 'Test Leader', joined_at: team().created_at }, { user_id: U2, display_name: 'Sam', joined_at: team().created_at }], next_cursor: null });
  vi.spyOn(api, 'pendingRequests').mockResolvedValue({ items: [], next_cursor: null });
  vi.spyOn(api, 'invitations').mockResolvedValue({ items: [], next_cursor: null });
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(json({ status: 'ok' }))));
}
async function detail() {
  render(<App />); fireEvent.click(await screen.findByRole('button', { name: /Test Challenge/ }));
  fireEvent.click(await screen.findByRole('button', { name: /View Test Team Alpha/ }));
  await screen.findByLabelText('Recipient account UUID');
  fireEvent.click(screen.getByRole('tab', { name: 'Find & Invite' }));
}
it('keeps recipient input, removal confirmation and private reads intact across panel navigation', async () => {
  workspace(); await detail();
  const recipient = screen.getByLabelText('Recipient account UUID') as HTMLInputElement;
  fireEvent.change(recipient, { target: { value: U2 } });
  fireEvent.click(screen.getByRole('tab', { name: 'Members' }));
  fireEvent.click(screen.getByRole('button', { name: 'Manage membership' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Remove Sam' }));
  const confirm = screen.getByRole('button', { name: 'Confirm removal' });
  const reads = vi.mocked(api.pendingRequests).mock.calls.length;
  for (const name of ['Find & Invite', 'Join requests', 'Members']) fireEvent.click(screen.getByRole('tab', { name }));
  expect(screen.getByLabelText('Recipient account UUID')).toBe(recipient); expect(recipient.value).toBe(U2);
  expect(screen.getByRole('button', { name: 'Confirm removal' })).toBe(confirm);
  expect(api.pendingRequests).toHaveBeenCalledTimes(reads); expect(api.members).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' })); expect(screen.queryByRole('button', { name: 'Confirm removal' })).toBeNull();
  const creation = screen.getByLabelText('Create team', { selector: 'form' });
  expect(screen.getByRole('tablist', { name: 'Team management' }).compareDocumentPosition(creation) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it('keeps pending and uncertain invitation commands reachable across panel navigation without resubmitting', async () => {
  workspace(); let reject!: (error: Error) => void;
  const issue = vi.spyOn(api, 'issueInvitation').mockImplementation(() => new Promise((_, fail) => { reject = fail; }));
  await detail(); fireEvent.change(screen.getByLabelText('Recipient account UUID'), { target: { value: U2 } });
  fireEvent.click(screen.getByRole('button', { name: 'Issue invitation' }));
  const signal = issue.mock.calls[0][5]!;
  fireEvent.click(screen.getByRole('tab', { name: 'Members' })); fireEvent.click(screen.getByRole('tab', { name: 'Find & Invite' }));
  expect(signal.aborted).toBe(false); expect(issue).toHaveBeenCalledTimes(1);
  await act(async () => reject(new ApiError()));
  const retry = await screen.findByRole('button', { name: 'Retry original invitation' });
  fireEvent.click(screen.getByRole('tab', { name: 'Join requests' })); fireEvent.click(screen.getByRole('tab', { name: 'Find & Invite' }));
  expect(screen.getByRole('button', { name: 'Retry original invitation' })).toBe(retry);
  expect((screen.getByLabelText('Recipient account UUID') as HTMLInputElement).readOnly).toBe(true);
  expect(issue).toHaveBeenCalledTimes(1);
});

it('places the ID above a helpful empty inbox and de-emphasizes idle pagination', async () => {
  workspace(); render(<App />); fireEvent.click(await screen.findByRole('button', { name: /Test Challenge/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Invitations' })); await screen.findByText('No invitations on this page.');
  const card = screen.getByRole('region', { name: 'Your participant ID' });
  expect(card.compareDocumentPosition(screen.getByRole('heading', { name: 'Your invitations' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(screen.getByRole('navigation', { name: 'Invitation pages' }).getAttribute('data-idle')).toBe('true');
});

it('keeps clipboard controls out of invitation commands and shows named invitation state and expiry', async () => {
  workspace(); vi.mocked(api.invitations).mockResolvedValue({ items: [invitation({ team_name: 'Team Sprout' })], next_cursor: null });
  const redeem = vi.spyOn(api, 'redeemInvitation');
  render(<App />); fireEvent.click(await screen.findByRole('button', { name: /Test Challenge/ })); fireEvent.click(screen.getByRole('button', { name: 'Invitations' }));
  await screen.findByRole('heading', { name: 'Invitation to Team Sprout' });
  expect(screen.getByText('pending')).toBeTruthy(); expect(screen.getByText(/Expires/)).toBeTruthy();
  vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } as unknown as Clipboard });
  fireEvent.click(screen.getByRole('button', { name: 'Copy account ID' })); await screen.findByText('Account ID copied.');
  expect(redeem).not.toHaveBeenCalled(); expect(document.body.textContent).not.toContain(session().csrf_token);
});
