import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_REGS, NOTIFS, SESSIONS, GALLERY, EVENTS, MEMBER } from './data';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

export function AppProvider({ children }) {
  const [auth, setAuth] = useState(() => load('doci_auth', false));
  const [photo, setPhoto] = useState(() => load('doci_photo', MEMBER.photo));
  const [lang, setLang] = useState(() => load('doci_lang', 'id'));
  const [themePref, setThemePref] = useState(() => load('doci_theme', 'system'));
  const [bikes, setBikes] = useState(() => load('doci_bikes', [
    { id: 'bk1', model: MEMBER.bike, year: '2024', color: 'Merah', plate: 'B 4412 XYZ', status: 'Terverifikasi' },
  ]));
  const [regs, setRegs] = useState(() => load('doci_regs', INITIAL_REGS));
  const [notifs, setNotifs] = useState(() => load('doci_notifs', NOTIFS));
  const [sessions, setSessions] = useState(SESSIONS);
  const [gallery, setGallery] = useState(GALLERY);
  const [toast, setToast] = useState(null);
  const tRef = useRef();

  useEffect(() => save('doci_auth', auth), [auth]);
  useEffect(() => save('doci_photo', photo), [photo]);
  useEffect(() => save('doci_lang', lang), [lang]);
  useEffect(() => save('doci_theme', themePref), [themePref]);
  useEffect(() => save('doci_bikes', bikes), [bikes]);
  useEffect(() => save('doci_regs', regs), [regs]);
  useEffect(() => save('doci_notifs', notifs), [notifs]);

  const showToast = useCallback((msg, type = 'ok') => {
    clearTimeout(tRef.current);
    setToast({ msg, type, k: Date.now() });
    tRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addNotif = (n) => setNotifs((l) => [{ id: 'n' + Date.now(), unread: true, time: 'Baru saja', ...n }, ...l]);

  const register = (id) => {
    setRegs((r) => ({ ...r, [id]: 'registered' }));
    const ev = EVENTS.find((e) => e.id === id);
    addNotif({ type: 'event', title: `Pendaftaran ${ev.title} berhasil`, text: 'Tunjukkan kartu peserta di titik kumpul.' });
  };
  const cancel = (id) => {
    setRegs((r) => ({ ...r, [id]: 'cancelled' }));
    const ev = EVENTS.find((e) => e.id === id);
    addNotif({ type: 'event', title: `${ev.title} dibatalkan atas permintaan Anda`, text: ev.price ? 'Refund diproses dalam 3 hari kerja.' : 'Anda dapat mendaftar kembali selama kuota tersedia.' });
  };

  const value = useMemo(() => ({
    auth, setAuth, photo, setPhoto, lang, setLang, themePref, setThemePref, bikes, setBikes,
    regs, setRegs, register, cancel, notifs, setNotifs, unread: notifs.filter((n) => n.unread).length,
    sessions, setSessions, gallery, setGallery, toast, showToast,
  }), [auth, photo, lang, themePref, bikes, regs, notifs, sessions, gallery, toast, showToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
