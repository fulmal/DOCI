import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppProvider, useApp } from './store';
import { NavCtx, Toast } from './ui';
import { Icon } from './icons';
import Home from './screens/Home';
import Events, { EventDetail } from './screens/Events';
import Community, { NewsDetail } from './screens/Community';
import Profile, { Password, Sessions, About, Docs, Faq, Contact, Notifications, PersonalData, MyVehicles, IdentityDocs } from './screens/Profile';
import { Bills, Merch, Invite } from './screens/Extras';
import Login from './screens/Login';
import Register from './screens/Register';

const TABS = [
  { k: 'Beranda', i: 'home' },
  { k: 'Kegiatan', i: 'calendar' },
  { k: 'Komunitas', i: 'users' },
  { k: 'Profil', i: 'user' },
];

const SCREENS = {
  event: EventDetail, news: NewsDetail, notif: Notifications, password: Password, sessions: Sessions,
  about: About, docs: Docs, faq: Faq, contact: Contact, bills: Bills, merch: Merch, invite: Invite,
  personal: PersonalData, vehicles: MyVehicles, identity: IdentityDocs,
};

function Shell() {
  const { auth, toast } = useApp();
  const [authScreen, setAuthScreen] = useState('login');
  const [tab, setTab] = useState('Beranda');
  const [sub, setSub] = useState('Berita');
  const [stack, setStack] = useState([]);

  const push = useCallback((name, props = {}) => setStack((s) => [...s, { name, props, k: Date.now() }]), []);
  const pop = useCallback(() => setStack((s) => s.slice(0, -1)), []);
  const nav = useMemo(() => ({ push, pop }), [push, pop]);

  const goTab = (t, s) => { setStack([]); setTab(t); if (s) setSub(s); };

  useEffect(() => { if (!auth) { setStack([]); setTab('Beranda'); setAuthScreen('login'); } }, [auth]);
  useEffect(() => { if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !import.meta.env.DEV) navigator.serviceWorker.register('sw.js').catch(() => {}); }, []);

  return (
    <NavCtx.Provider value={nav}>
      <div className="stage">
        <div className="app">
          {!auth ? (authScreen === 'register' ? <Register onBack={() => setAuthScreen('login')} /> : <Login onRegister={() => setAuthScreen('register')} />) : (
            <>
              <main className="pane" key={tab}>
                {tab === 'Beranda' && <Home goTab={goTab} />}
                {tab === 'Kegiatan' && <Events />}
                {tab === 'Komunitas' && <Community sub={sub} setSub={setSub} />}
                {tab === 'Profil' && <Profile />}
              </main>
              <nav className="tabbar" aria-label="Navigasi utama">
                {TABS.map((t) => (
                  <button key={t.k} className={tab === t.k ? 'on' : ''} onClick={() => goTab(t.k)} aria-current={tab === t.k ? 'page' : undefined}>
                    <Icon name={t.i} size={26} stroke={tab === t.k ? 2.2 : 1.7} />
                    <span>{t.k}</span>
                  </button>
                ))}
              </nav>
              {stack.map((s, idx) => {
                const C = SCREENS[s.name];
                return <section key={s.k} className={'overlay' + (idx < stack.length - 1 ? ' under' : '')}><C {...s.props} /></section>;
              })}
            </>
          )}
          <Toast toast={toast} />
        </div>
      </div>
    </NavCtx.Provider>
  );
}

export default function App() { return <AppProvider><Shell /></AppProvider>; }
