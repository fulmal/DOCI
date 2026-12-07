import { useRef, useState } from 'react';
import { Icon } from '../icons';
import { Header, Row, Sheet, Badge, useNav } from '../ui';
import { useApp } from '../store';
import { MEMBER, FAQ, DOCS, CHAPTERS } from '../data';
import { MemberCardSheet } from './shared';
import { Empty } from './Events';

const COPY = {
  id: {
    title: 'Profil',
    myData: 'Data saya',
    personal: 'Data Pribadi',
    vehicles: 'Kendaraan',
    identity: 'Dokumen Identitas',
    ready: 'Siap ikut kegiatan',
    bills: 'Tagihan & Pembayaran',
    prefs: 'Preferensi',
    lang: 'Bahasa',
    theme: 'Tampilan',
    themes: { system: 'Ikuti sistem', light: 'Mode terang', dark: 'Mode gelap' },
    sec: 'Keamanan',
    pw: 'Ganti password',
    sess: 'Sesi perangkat',
    showCard: 'Lihat kartu member',
    events: 'Kegiatan',
    checkin: 'Check-in',
    member: 'Member',
    chapter: 'Chapter',
    info: 'Info DOCI',
    about: 'Tentang DOCI',
    docs: 'Dokumen',
    faq: 'FAQ',
    contact: 'Kontak',
    logout: 'Keluar',
  },
  en: {
    title: 'Profile',
    myData: 'My data',
    personal: 'Personal Info',
    vehicles: 'Vehicles',
    identity: 'Identity Documents',
    ready: 'Ready for events',
    bills: 'Bills & Payments',
    prefs: 'Preferences',
    lang: 'Language',
    theme: 'Appearance',
    themes: { system: 'Follow system', light: 'Light mode', dark: 'Dark mode' },
    sec: 'Security',
    pw: 'Change password',
    sess: 'Device sessions',
    showCard: 'View member card',
    events: 'Events',
    checkin: 'Check-in',
    member: 'Member',
    chapter: 'Chapter',
    info: 'About DOCI',
    about: 'About DOCI',
    docs: 'Documents',
    faq: 'FAQ',
    contact: 'Contact',
    logout: 'Sign Out',
  },
};

export function SubPage({ title, children, bottom }) {
  const nav = useNav();
  return (
    <div className="detail light">
      <Header title={title} back onBack={nav.pop} />
      <div className="scroll"><div className="pad">{children}</div><div className="safe-gap" style={bottom ? { height: 100 } : undefined} /></div>
      {bottom}
    </div>
  );
}

export default function Profile() {
  const nav = useNav();
  const { setAuth, photo, setPhoto, lang, setLang, themePref, setThemePref, bikes, regs, showToast } = useApp();
  const [card, setCard] = useState(false);
  const [out, setOut] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const fileRef = useRef();
  const t = COPY[lang] || COPY.id;
  const attended = Object.values(regs).filter((s) => s === 'checkedin').length;
  const total = Object.values(regs).filter((s) => s !== 'cancelled').length;
  const vehiclesSub = bikes.map((b) => `${b.model} · ${b.plate}`).join(', ');
  const copy = () => { navigator.clipboard?.writeText(MEMBER.no); showToast('Nomor member disalin'); };
  const onPickPhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result;
      const img = new window.Image();
      img.onload = () => {
        const scale = Math.min(1, 360 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        setPhoto(canvas.toDataURL('image/jpeg', 0.86));
        showToast('Foto profil diperbarui');
      };
      img.onerror = () => { setPhoto(src); showToast('Foto profil diperbarui'); };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <Header title={t.title} />
      <div className="scroll">
        <div className="pad">
          <div className="card me">
            <div className="me-top">
              <button className="me-avatar" onClick={() => fileRef.current?.click()} aria-label="Ubah foto profil">
                <span className="me-photo"><img src={photo} alt={MEMBER.name} /></span>
                <span className="me-cam"><Icon name="camera" size={14} stroke={2.2} /></span>
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={onPickPhoto} hidden />
              <div className="me-t">
                <b>{MEMBER.name}</b>
                <button className="mono copy" onClick={copy}>{MEMBER.no} <Icon name="copy" size={13} /></button>
                <Badge kind="ok">{MEMBER.status}</Badge>
              </div>
            </div>
            <div className="me-stats">
              <div><b>{total}</b><small>{t.events}</small></div>
              <div><b>{attended}</b><small>{t.checkin}</small></div>
              <div><b>{MEMBER.yearsStreak}th</b><small>{t.member}</small></div>
              <div><b>{MEMBER.chapter}</b><small>{t.chapter}</small></div>
            </div>
            <button className="btn block" onClick={() => setCard(true)}><Icon name="qr" size={20} /> {t.showCard}</button>
          </div>

          <h2 className="grp"><span className="bar" />{t.myData}</h2>
          <div className="card list">
            <Row icon="user" label={t.personal} sub={MEMBER.short} onClick={() => nav.push('personal')} />
            <Row icon="bike" label={t.vehicles} sub={vehiclesSub} onClick={() => nav.push('vehicles')} />
            <Row icon="idcard" label={t.identity} sub={<Badge kind="ok">{t.ready}</Badge>} onClick={() => nav.push('identity')} />
            <Row icon="receipt" label={t.bills} onClick={() => nav.push('bills')} />
          </div>

          <h2 className="grp"><span className="bar" />{t.prefs}</h2>
          <div className="card list">
            <div className="row static">
              <span className="row-ic"><Icon name="lang" size={20} /></span>
              <span className="row-t"><b>{t.lang}</b></span>
              <div className="lang-seg" role="group" aria-label={t.lang}>
                {['id', 'en'].map((code) => (
                  <button key={code} type="button" className={lang === code ? 'on' : ''} onClick={() => { setLang(code); showToast(code === 'id' ? 'Bahasa: Indonesia' : 'Language: English', 'info'); }}>
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <Row icon="moon" label={t.theme} sub={t.themes[themePref]} onClick={() => setThemeOpen(true)} />
          </div>

          <h2 className="grp"><span className="bar" />{t.sec}</h2>
          <div className="card list">
            <Row icon="key" label={t.pw} onClick={() => nav.push('password')} />
            <Row icon="devices" label={t.sess} onClick={() => nav.push('sessions')} />
          </div>

          <h2 className="grp"><span className="bar" />{t.info}</h2>
          <div className="card list">
            <Row icon="info" label={t.about} onClick={() => nav.push('about')} />
            <Row icon="doc" label={t.docs} onClick={() => nav.push('docs')} />
            <Row icon="help" label={t.faq} onClick={() => nav.push('faq')} />
            <Row icon="headset" label={t.contact} onClick={() => nav.push('contact')} />
          </div>

          <div className="card list" style={{ marginTop: 20 }}>
            <Row icon="logout" label={t.logout} danger onClick={() => setOut(true)} />
          </div>
          <p className="ver">DOC Indonesia · v1.0.0</p>
        </div>
        <div className="safe-gap" />
      </div>
      <MemberCardSheet open={card} onClose={() => setCard(false)} />
      <Sheet open={themeOpen} onClose={() => setThemeOpen(false)} title={t.theme}>
        <div className="opt-list">
          {Object.entries(t.themes).map(([k, lbl]) => (
            <button key={k} className={themePref === k ? 'on' : ''} onClick={() => { setThemePref(k); setThemeOpen(false); showToast(`${t.theme}: ${lbl}`, 'info'); }}>
              <span>{lbl}</span>
              {themePref === k && <Icon name="check" size={18} stroke={2.6} />}
            </button>
          ))}
        </div>
      </Sheet>
      <Sheet open={out} onClose={() => setOut(false)} title="Keluar dari akun?">
        <div className="sheet-pad">
          <p className="body">Anda perlu masuk kembali untuk mengakses kartu member dan kegiatan.</p>
          <div className="btn-row">
            <button className="btn ghost" onClick={() => setOut(false)}>Batal</button>
            <button className="btn danger" onClick={() => { setOut(false); setAuth(false); }}>Keluar</button>
          </div>
        </div>
      </Sheet>
    </>
  );
}

export function PersonalData() {
  const nav = useNav();
  const { showToast } = useApp();
  const [f, setF] = useState({ name: MEMBER.name, phone: MEMBER.phone, chapter: MEMBER.chapter, email: 'revy@docindonesia.org', emerg: 'Dinda (Istri) · 0812-9998-8877' });
  return (
    <SubPage title="Data Pribadi">
      <div className="card form">
        <label className="field"><span>Nama lengkap</span><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="field"><span>Nomor member</span><input value={MEMBER.no} readOnly className="mono" style={{ background: 'var(--cloud)' }} /></label>
        <label className="field"><span>Nomor WhatsApp</span><input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
        <label className="field"><span>Email</span><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="field">
          <span>Chapter</span>
          <select value={f.chapter} onChange={(e) => setF({ ...f, chapter: e.target.value })}>
            {CHAPTERS.map((c) => <option key={c} value={c}>Chapter {c}</option>)}
          </select>
        </label>
        <label className="field" style={{ marginBottom: 0 }}><span>Kontak darurat</span><input value={f.emerg} onChange={(e) => setF({ ...f, emerg: e.target.value })} /></label>
      </div>
      <button className="btn block" onClick={() => { showToast('Data pribadi disimpan'); nav.pop(); }}>Simpan perubahan</button>
    </SubPage>
  );
}

export function MyVehicles() {
  const { bikes, setBikes, showToast } = useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [v, setV] = useState({ model: 'Diavel V4', year: '2025', color: 'Hitam', plate: '' });
  const saveBike = () => {
    if (!v.plate.trim()) { showToast('Masukkan nomor polisi', 'info'); return; }
    setBikes((l) => [...l, { id: 'bk' + Date.now(), ...v, plate: v.plate.toUpperCase(), status: 'Menunggu verifikasi' }]);
    setAddOpen(false);
    setV({ model: 'Diavel V4', year: '2025', color: 'Hitam', plate: '' });
    showToast('Kendaraan ditambahkan');
  };
  return (
    <SubPage title="Kendaraan">
      <div className="stack">
        {bikes.map((b) => (
          <div key={b.id} className="card list">
            <div className="row static">
              <span className="row-ic" style={{ background: 'var(--red-t50)', color: 'var(--red)' }}><Icon name="bike" size={20} /></span>
              <span className="row-t"><b>Ducati {b.model}</b><small>{b.year} · {b.color} · <span className="mono">{b.plate}</span></small></span>
              <Badge kind={b.status === 'Terverifikasi' ? 'ok' : 'warn'}>{b.status}</Badge>
            </div>
          </div>
        ))}
        <button className="btn block" onClick={() => setAddOpen(true)}><Icon name="plus" size={18} /> Tambah kendaraan</button>
      </div>
      <Sheet open={addOpen} onClose={() => setAddOpen(false)} title="Tambah kendaraan">
        <div className="sheet-pad">
          <label className="field"><span>Model Ducati</span><input value={v.model} onChange={(e) => setV({ ...v, model: e.target.value })} /></label>
          <div className="reg-row2">
            <label className="field"><span>Tahun</span><input type="number" value={v.year} onChange={(e) => setV({ ...v, year: e.target.value })} /></label>
            <label className="field"><span>Warna</span><input value={v.color} onChange={(e) => setV({ ...v, color: e.target.value })} /></label>
          </div>
          <label className="field"><span>Nomor polisi (plat)</span><input className="mono" placeholder="B 1234 XYZ" value={v.plate} onChange={(e) => setV({ ...v, plate: e.target.value.toUpperCase() })} /></label>
          <button className="btn block" onClick={saveBike}>Simpan kendaraan</button>
        </div>
      </Sheet>
    </SubPage>
  );
}

export function IdentityDocs() {
  const { showToast } = useApp();
  const docs = [
    { k: 'KTP', meta: 'NIK terverifikasi · 3174••••••••0021', ok: true },
    { k: 'SIM C', meta: 'Berlaku hingga 12 Agu 2029', ok: true },
    { k: 'STNK Utama', meta: 'Ducati Panigale V4 S · B 4412 XYZ', ok: true },
  ];
  return (
    <SubPage title="Dokumen Identitas">
      <div className="reg-banner info" style={{ background: 'var(--ok-t)', borderColor: '#BCE5CE', color: '#0B6E3D' }}>
        <Icon name="check" size={18} stroke={2.6} />
        <div><b>Siap ikut kegiatan</b>Seluruh dokumen identitas dan keselamatan berkendara telah terverifikasi.</div>
      </div>
      <div className="card list">
        {docs.map((d) => (
          <div key={d.k} className="row static">
            <span className="row-ic" style={{ background: 'var(--ok-t)', color: 'var(--ok)' }}><Icon name="idcard" size={20} /></span>
            <span className="row-t"><b>{d.k}</b><small>{d.meta}</small></span>
            <Badge kind="ok">Terverifikasi</Badge>
          </div>
        ))}
      </div>
      <button className="btn ghost block" style={{ marginTop: 16 }} onClick={() => showToast('Permintaan pembaruan dokumen dikirim ke admin', 'info')}>Ajukan pembaruan dokumen</button>
    </SubPage>
  );
}

export function Password() {
  const nav = useNav(); const { showToast } = useApp();
  const [v, setV] = useState({ a: '', b: '', c: '' });
  const [show, setShow] = useState(false);
  const strong = v.b.length >= 8 && /\d/.test(v.b) && /[A-Za-z]/.test(v.b);
  const match = v.b && v.b === v.c;
  const ok = v.a && strong && match;
  const f = (k) => (e) => setV({ ...v, [k]: e.target.value });
  return (
    <SubPage title="Ganti password">
      <div className="card form">
        <label className="field"><span>Password saat ini</span><input type={show ? 'text' : 'password'} value={v.a} onChange={f('a')} /></label>
        <label className="field"><span>Password baru</span><input type={show ? 'text' : 'password'} value={v.b} onChange={f('b')} placeholder="Min. 8 karakter, huruf & angka" /></label>
        <ul className="rules">
          <li className={v.b.length >= 8 ? 'ok' : ''}><Icon name="check" size={14} stroke={3} /> Minimal 8 karakter</li>
          <li className={/\d/.test(v.b) && /[A-Za-z]/.test(v.b) ? 'ok' : ''}><Icon name="check" size={14} stroke={3} /> Kombinasi huruf &amp; angka</li>
        </ul>
        <label className="field"><span>Ulangi password baru</span><input type={show ? 'text' : 'password'} value={v.c} onChange={f('c')} />
          {v.c && !match && <em className="err">Password tidak sama</em>}</label>
        <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Tampilkan password</label>
      </div>
      <button className="btn block" disabled={!ok} onClick={() => { showToast('Password berhasil diganti'); nav.pop(); }}>Simpan password</button>
    </SubPage>
  );
}

export function Sessions() {
  const { sessions, setSessions, showToast } = useApp();
  return (
    <SubPage title="Sesi perangkat">
      <p className="body muted-t" style={{ marginTop: 4 }}>Perangkat yang saat ini masuk ke akun Anda. Keluarkan perangkat yang tidak Anda kenali.</p>
      <div className="card list">
        {sessions.map((s) => (
          <div key={s.id} className="row static">
            <span className="row-ic"><Icon name={s.device.includes('Chrome') || s.device.includes('Aplikasi') ? 'devices' : 'phone'} size={20} /></span>
            <span className="row-t"><b>{s.device}</b><small>{s.loc} · {s.time}</small></span>
            {s.current ? <Badge kind="ok">Ini Anda</Badge> : (
              <button className="link-btn danger" onClick={() => { setSessions((l) => l.filter((x) => x.id !== s.id)); showToast('Perangkat dikeluarkan', 'info'); }}>Keluarkan</button>
            )}
          </div>
        ))}
      </div>
    </SubPage>
  );
}

export function About() {
  return (
    <SubPage title="Tentang DOCI">
      <div className="about-hero"><img src="img/logo-horizontal-white.png" alt="DOC Indonesia" /></div>
      <div className="card form">
        <h3 className="d-h" style={{ marginTop: 0 }}>Ducati Owners Club Indonesia</h3>
        <p className="body">DOCI adalah wadah resmi para pemilik dan penggemar Ducati di Indonesia. Kami menyatukan passion berkendara melalui touring, riding clinic, track day, dan kegiatan sosial yang berdampak.</p>
        <p className="body">Dengan chapter di berbagai kota, DOCI mengedepankan keselamatan, persaudaraan, dan kontribusi bagi masyarakat.</p>
        <div className="info-grid two">
          <div><small>Berdiri</small><b>2012</b></div>
          <div><small>Chapter</small><b>7 kota</b></div>
          <div><small>Member</small><b>1.200+</b></div>
          <div><small>Kegiatan / tahun</small><b>40+</b></div>
        </div>
      </div>
    </SubPage>
  );
}

export function Docs() {
  const { showToast } = useApp();
  return (
    <SubPage title="Dokumen">
      <div className="card list">
        {DOCS.map((d) => (
          <Row key={d.id} icon="doc" label={d.title} sub={d.meta} onClick={() => showToast('Mengunduh ' + d.title, 'info')}
            right={<Icon name="download" size={20} className="muted" />} />
        ))}
      </div>
    </SubPage>
  );
}

export function Faq() {
  const [o, setO] = useState(0);
  return (
    <SubPage title="FAQ">
      <div className="card list">
        {FAQ.map((f, i) => (
          <div key={f.q} className={'faq' + (o === i ? ' open' : '')}>
            <button onClick={() => setO(o === i ? -1 : i)}><b>{f.q}</b><Icon name="chevD" size={20} /></button>
            <div className="faq-a"><p>{f.a}</p></div>
          </div>
        ))}
      </div>
    </SubPage>
  );
}

export function Contact() {
  const items = [
    { i: 'whatsapp', t: 'WhatsApp Admin', s: '+62 812-0000-1234', h: 'https://wa.me/628120000123' },
    { i: 'mail', t: 'Email', s: 'halo@docindonesia.org', h: 'mailto:halo@docindonesia.org' },
    { i: 'global', t: 'Website', s: 'docindonesia.org', h: 'https://docindonesia.org' },
    { i: 'pin', t: 'Sekretariat', s: 'Jakarta Selatan, Indonesia', h: '#' },
  ];
  return (
    <SubPage title="Kontak">
      <p className="body muted-t" style={{ marginTop: 4 }}>Tim admin siap membantu Senin–Jumat, 09.00–17.00 WIB.</p>
      <div className="card list">
        {items.map((c) => <a key={c.t} href={c.h} target="_blank" rel="noreferrer" className="row"><span className="row-ic"><Icon name={c.i} size={20} /></span><span className="row-t"><b>{c.t}</b><small>{c.s}</small></span><Icon name="chevR" size={18} className="muted" /></a>)}
      </div>
    </SubPage>
  );
}

export function Notifications() {
  const nav = useNav(); const { notifs, setNotifs } = useApp();
  const ic = { event: 'calendar', pay: 'wallet', gallery: 'image' };
  return (
    <div className="detail light">
      <Header title="Notifikasi" back onBack={nav.pop} right={notifs.some((n) => n.unread) && <button className="hdr-link" onClick={() => setNotifs((l) => l.map((n) => ({ ...n, unread: false })))}>Tandai dibaca</button>} />
      <div className="scroll"><div className="pad stack tight-stack">
        {notifs.map((n) => (
          <button key={n.id} className={'card notif' + (n.unread ? ' unread' : '')} onClick={() => setNotifs((l) => l.map((x) => x.id === n.id ? { ...x, unread: false } : x))}>
            <span className="row-ic"><Icon name={ic[n.type]} size={20} /></span>
            <div><b>{n.title}</b><p>{n.text}</p><small>{n.time}</small></div>
            {n.unread && <i className="udot" />}
          </button>
        ))}
        {!notifs.length && <Empty icon="bell" t="Belum ada notifikasi" s="Kabar terbaru akan muncul di sini." />}
      </div></div>
    </div>
  );
}
