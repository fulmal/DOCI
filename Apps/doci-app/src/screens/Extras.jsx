import { useState } from 'react';
import { Icon } from '../icons';
import { Badge, Sheet, useNav } from '../ui';
import { useApp } from '../store';
import { MEMBER, idr } from '../data';
import { SubPage } from './Profile';

/* ---------------- Tagihan ---------------- */
const BILLS = [
  { id: 'b1', t: 'Iuran Tahunan 2027', s: 'Early bird · jatuh tempo 31 Des 2026', amt: 750000, old: 900000, paid: false },
  { id: 'b2', t: 'Iuran Tahunan 2026', s: 'Dibayar 12 Jan 2026 · QRIS', amt: 900000, paid: true },
  { id: 'b3', t: 'Iuran Tahunan 2025', s: 'Dibayar 08 Jan 2025 · Virtual Account', amt: 850000, paid: true },
];

export function Bills() {
  const { showToast } = useApp();
  const [bills, setBills] = useState(BILLS);
  const [busy, setBusy] = useState(null);
  const due = bills.filter((b) => !b.paid);
  const total = due.reduce((a, b) => a + b.amt, 0);

  const pay = (id) => {
    setBusy(id);
    setTimeout(() => { setBills((l) => l.map((b) => (b.id === id ? { ...b, paid: true, s: 'Dibayar hari ini · QRIS' } : b))); setBusy(null); showToast('Pembayaran berhasil'); }, 1300);
  };

  return (
    <SubPage title="Tagihan">
      <div className="card bill-sum">
        <span className="overline red">Total belum dibayar</span>
        <b className="amt">{idr(total) === 'Gratis' ? 'Rp 0' : idr(total)}</b>
        <small className="muted-t">{due.length ? `${due.length} tagihan menunggu pembayaran` : 'Semua tagihan sudah lunas 🎉'}</small>
      </div>

      {due.length > 0 && <h2 className="grp"><span className="bar" />Belum dibayar</h2>}
      {due.map((b) => (
        <div key={b.id} className="card bill">
          <div className="bill-top">
            <span className="row-ic"><Icon name="receipt" size={20} /></span>
            <div className="bill-t"><b>{b.t}</b><small>{b.s}</small></div>
            <Badge kind="warn">Menunggu</Badge>
          </div>
          <div className="bill-amt">
            <div><b>{idr(b.amt)}</b>{b.old && <s>{idr(b.old)}</s>}</div>
            <button className="btn sm" disabled={busy === b.id} onClick={() => pay(b.id)}>{busy === b.id ? <span className="spin sm" /> : 'Bayar'}</button>
          </div>
        </div>
      ))}

      <h2 className="grp"><span className="bar" />Riwayat</h2>
      <div className="card list">
        {bills.filter((b) => b.paid).map((b) => (
          <div key={b.id} className="row static">
            <span className="row-ic"><Icon name="check" size={20} stroke={2.4} /></span>
            <span className="row-t"><b>{b.t}</b><small>{b.s}</small></span>
            <span className="bill-paid"><b>{idr(b.amt)}</b><Badge kind="ok">Lunas</Badge></span>
          </div>
        ))}
      </div>
    </SubPage>
  );
}

/* ---------------- Merch ---------------- */
const PRODUCTS = [
  { id: 'p1', n: 'Kaos DOCI Classic', p: 185000, i: 'shirt', c: 'Kaos', tone: 'red' },
  { id: 'p2', n: 'Jaket Riding DOCI', p: 650000, i: 'jacket', c: 'Jaket', tone: 'dark' },
  { id: 'p3', n: 'Topi Snapback', p: 120000, i: 'cap', c: 'Aksesori', tone: 'dark' },
  { id: 'p4', n: 'Sticker Pack Ducati', p: 45000, i: 'sticker', c: 'Aksesori', tone: 'red' },
  { id: 'p5', n: 'Mug Enamel DOCI', p: 95000, i: 'mug', c: 'Aksesori', tone: 'red' },
  { id: 'p6', n: 'Tas Pinggang Touring', p: 235000, i: 'pack', c: 'Tas', tone: 'dark' },
];

export function Merch() {
  const { showToast } = useApp();
  const nav = useNav();
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const count = items.reduce((a, p) => a + cart[p.id], 0);
  const total = items.reduce((a, p) => a + cart[p.id] * p.p, 0);
  const add = (id, d = 1) => setCart((c) => { const n = (c[id] || 0) + d; const x = { ...c }; if (n <= 0) delete x[id]; else x[id] = n; return x; });

  return (
    <SubPage title="Merch DOCI" bottom={count > 0 && (
      <button className="cart-bar" onClick={() => setOpen(true)}>
        <span className="cart-n">{count}</span>
        <span className="cart-t"><small>Keranjang</small><b>{idr(total)}</b></span>
        <span className="cart-go">Lihat <Icon name="chevR" size={16} stroke={2.6} /></span>
      </button>
    )}>
      <div className="merch-banner">
        <div><span className="overline">Official store</span><h3>Pakai identitasmu di setiap ride</h3><p>Merchandise resmi DOCI, khusus member.</p></div>
        <Icon name="bag" size={56} stroke={1.3} />
      </div>
      <div className="products">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="product">
            <div className={'prod-img ' + p.tone}>
              <img src="img/logo-square-white.png" alt="" />
              <Icon name={p.i} size={54} stroke={1.4} />
              <span className="prod-cat">{p.c}</span>
            </div>
            <b>{p.n}</b>
            <div className="prod-foot">
              <span>{idr(p.p)}</span>
              {cart[p.id] ? (
                <div className="qty"><button onClick={() => add(p.id, -1)} aria-label="Kurangi"><Icon name="minus" size={16} stroke={2.6} /></button><b>{cart[p.id]}</b><button onClick={() => add(p.id)} aria-label="Tambah"><Icon name="plus" size={16} stroke={2.6} /></button></div>
              ) : (
                <button className="add" onClick={() => add(p.id)} aria-label={'Tambah ' + p.n}><Icon name="plus" size={18} stroke={2.6} /></button>
              )}
            </div>
          </div>
        ))}
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Keranjang">
        <div className="sheet-pad">
          <div className="sum">
            {items.map((p) => <div key={p.id}><span>{cart[p.id]}× {p.n}</span><b>{idr(p.p * cart[p.id])}</b></div>)}
            <div className="tot"><span>Total</span><b>{idr(total)}</b></div>
          </div>
          <p className="hint"><Icon name="pin" size={14} /> Diambil di kegiatan berikutnya atau dikirim ke alamat Anda.</p>
          <button className="btn block" style={{ marginTop: 14 }} onClick={() => { setOpen(false); setCart({}); showToast('Pesanan dibuat · cek di Tagihan'); }}>Checkout</button>
        </div>
      </Sheet>
    </SubPage>
  );
}

/* ---------------- Ajak ---------------- */
export function Invite() {
  const { showToast } = useApp();
  const code = 'REVY-DOCI27';
  const link = `https://docindonesia.org/gabung?ref=${code}`;
  const share = async () => {
    const text = `Yuk gabung Ducati Owners Club Indonesia! Daftar pakai kode ${code}: ${link}`;
    try { if (navigator.share) { await navigator.share({ title: 'Gabung DOC Indonesia', text, url: link }); return; } } catch { return; }
    navigator.clipboard?.writeText(text); showToast('Tautan undangan disalin');
  };
  const copy = () => { navigator.clipboard?.writeText(code); showToast('Kode disalin'); };
  const friends = [
    { n: 'Hendra K.', s: 'Sudah bergabung', ok: true },
    { n: 'Arif S.', s: 'Menunggu pembayaran', ok: false },
    { n: 'Taufik H.', s: 'Baru dikirim undangan', ok: false },
  ];
  return (
    <SubPage title="Ajak teman">
      <div className="invite-hero">
        <span className="invite-ic"><Icon name="gift" size={30} /></span>
        <h3>Ajak sesama Ducatisti, dapat bonus</h3>
        <p>Setiap teman yang bergabung memberi Anda <b>diskon iuran Rp 100.000</b>, dan teman Anda mendapat merch selamat datang.</p>
        <button className="code" onClick={copy}><small>KODE ANDA</small><b className="mono">{code}</b><Icon name="copy" size={18} /></button>
        <button className="btn block white" onClick={share}><Icon name="share" size={20} /> Bagikan undangan</button>
      </div>
      <div className="inv-stats">
        <div className="card"><b>3</b><small>Diundang</small></div>
        <div className="card"><b>1</b><small>Bergabung</small></div>
        <div className="card"><b>Rp 100rb</b><small>Bonus</small></div>
      </div>
      <h2 className="grp"><span className="bar" />Cara kerjanya</h2>
      <ol className="steps">
        <li><i>1</i><div><b>Bagikan kode</b><small>Kirim kode atau tautan ke teman pemilik Ducati.</small></div></li>
        <li><i>2</i><div><b>Teman mendaftar</b><small>Mereka memasukkan kode saat membayar keanggotaan.</small></div></li>
        <li><i>3</i><div><b>Bonus masuk</b><small>Diskon otomatis terpotong di tagihan iuran berikutnya.</small></div></li>
      </ol>
      <h2 className="grp"><span className="bar" />Teman yang Anda ajak</h2>
      <div className="card list">
        {friends.map((f) => (
          <div key={f.n} className="row static">
            <span className="row-ic"><Icon name="user" size={20} /></span>
            <span className="row-t"><b>{f.n}</b><small>{f.s}</small></span>
            {f.ok ? <Badge kind="ok">Bergabung</Badge> : <Badge kind="neutral">Proses</Badge>}
          </div>
        ))}
      </div>
    </SubPage>
  );
}
