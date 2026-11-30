import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import AuthForm from './components/AuthForm';
import Discovery from './components/Discovery';
import HealthStatus from './components/HealthStatus';
import { ErrorNotice, Loading } from './components/Feedback';
import { useSession } from './hooks/useSession';
import { useTeamCreation } from './hooks/useTeamCreation';
import { useAdmission } from './hooks/useAdmission';
import { useInvitations } from './hooks/useInvitations';
import { useDiscoveryNavigation } from './hooks/useDiscoveryNavigation';
import { useLifecycle } from './hooks/useLifecycle';
import ProfilePanel from './components/Profile';

export default function App() {
  const auth = useSession();
  const [profileEpoch, setProfileEpoch] = useState<number | null>(null);
  const profileButton = useRef<HTMLButtonElement>(null);
  const profileHeading = useRef<HTMLHeadingElement>(null);
  const profileVisible = auth.state.status === 'authenticated' && profileEpoch === auth.state.epoch;
  const previousProfile = useRef(false);
  useLayoutEffect(() => {
    if (profileVisible === previousProfile.current) return;
    previousProfile.current = profileVisible;
    if (profileVisible) { profileHeading.current?.focus(); profileHeading.current?.scrollIntoView?.({ block: 'start' }); }
    else profileButton.current?.focus();
  }, [profileVisible]);
  const navigation = useDiscoveryNavigation(auth.state.status === 'authenticated' ? auth.state.session.identity.user_id :
    auth.state.status === 'guest' || auth.state.status === 'ending' ? null : undefined);
  const creation = useTeamCreation(auth.state.status === 'authenticated' ? auth.state : null, auth.expired);
  const scope = auth.state.status === 'authenticated' ? auth.state : null;
  const admission = useAdmission(scope, auth.expired);
  const invitations = useInvitations(scope, auth.expired);
  const lifecycle = useLifecycle(scope, auth.expired);
  const signal = scope?.signal;
  const expireWorkspace = useCallback(() => { if (signal && !signal.aborted) auth.expired(); }, [signal, auth.expired]);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="header-inner">
      <a className="brand" href="#main" aria-label="Merge home"><span className="brand-mark" aria-hidden="true">m</span>merge<span className="brand-period">.</span></a>
      <span className="header-tagline">Better, together.</span>
      {auth.state.status === 'authenticated' && <div className="account"><span className="username">@{auth.state.session.identity.username}</span><button ref={profileButton} className="button secondary" aria-expanded={profileVisible} aria-controls="account-profile" onClick={() => setProfileEpoch(profileVisible ? null : auth.state.status === 'authenticated' ? auth.state.epoch : null)}>Profile</button><button className="button secondary" onClick={() => { if (auth.state.status === 'authenticated') auth.logout(auth.state.session); }}>Sign out</button></div>}
    </div></header>
    <main id="main" className="app-main" tabIndex={-1}>
      {auth.state.status === 'authenticated' && <section id="account-profile" className="account-surface" hidden={!profileVisible} aria-labelledby="account-profile-title">
        <div className="section-top"><h1 id="account-profile-title" ref={profileHeading} tabIndex={-1}>My profile</h1><button className="button secondary" onClick={() => setProfileEpoch(null)}>Back to workspace</button></div>
        <p className="muted">Changes stay in this tab when you return to the workspace. Save explicitly when ready.</p>
        <ProfilePanel key={`profile:${auth.state.epoch}`} session={auth.state.session} signal={auth.state.signal} onExpired={expireWorkspace} active={profileVisible} />
      </section>}
      {auth.state.status === 'checking' && <div className="center-state panel"><Loading>Restoring your session...</Loading></div>}
      {auth.state.status === 'error' && <div className="center-state panel"><h1>Let us reconnect.</h1><ErrorNotice error={auth.state.error} retry={auth.restore} /><p className="muted">We could not verify your session. Your workspace will stay hidden until we can.</p></div>}
      {auth.state.status === 'guest' && <AuthForm onSession={auth.accept} restore={auth.restore} message={auth.state.message} />}
      {auth.state.status === 'authenticated' && <div className="discovery-shell" hidden={profileVisible}><Discovery key={auth.state.epoch} sessionSignal={auth.state.signal} onExpired={expireWorkspace} creation={creation} admission={admission} invitations={invitations} lifecycle={lifecycle} restore={auth.restore} navigation={navigation.navigation} updateNavigation={navigation.update} /></div>}
      {auth.state.status === 'ending' && <div className="center-state panel"><h1>Signing out</h1>{auth.state.error ? <>
        <ErrorNotice error={auth.state.error} retry={() => { if (auth.state.status === 'ending') auth.logout(auth.state.session); }} />
        <p>Sign-out is not confirmed. Your server session may still be active. Your workspace has been cleared from this view.</p>
        <button className="text-button" onClick={auth.restore}>Check session</button>
      </> : <Loading>Closing your session...</Loading>}</div>}
    </main>
    <footer className="site-footer"><span>Merge - Built for connection.</span><details><summary>Service status</summary><HealthStatus /></details></footer>
  </>;
}
