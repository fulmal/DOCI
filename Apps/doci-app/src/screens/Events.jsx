import { useState } from 'react';
import { Icon } from '../icons';
import { Header, Chips, Badge, SectionTitle, Sheet, useNav } from '../ui';
import { useApp } from '../store';
import { EVENTS, CATEGORIES, dlong, idr } from '../data';
import { DateTile, EventCardBig, TicketSheet } from './shared';

export function statusBadge(s) {
  if (s === 'registered') return <Badge kind="ok">Terdaftar</Badge>;
  if (s === 'checkedin') return <Badge kind="ok">Sudah check-in</Badge>;
  if (s === 'cancelled') return <Badge kind="neutral">Dibatalkan</Badge>;
  return null;
}

function Agenda() {
  const nav = useNav();
  const { regs } = useApp();
  const [cat, setCat] = useState('Semua');
  const list = EVENTS.filter((e) => !e.past && (cat === 'Semua' || e.cat === cat)).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <div className="filters"><Chips items={['Semua', ...CATEGORIES]} value={cat} onChange={setCat} /></div>
      <div className="pad stack">
        {list.map((e) => <EventCardBig key={e.id} ev={e} regStatus={regs[e.id]} onClick={() => nav.push('event', { id: e.id })} />)}
        {!list.length && <Empty card icon="calendar" t="Belum ada kegiatan" s="Kegiatan pada kategori ini akan tampil di sini." action="Semua kategori" onAction={() => setCat('Semua')} />}
      </div>
    </>
  );
}

export const Empty = ({ icon, t, s, action, onAction, card }) => (
  <div className={'empty' + (card ? ' card ev-empty' : '')}>
    <span><Icon name={icon} size={28} /></span>
    <b>{t}</b>
    <small>{s}</small>
    {action && <button type="button" className="btn sm" onClick={onAction} style={{ marginTop: 10 }}>{action} <Icon name="chevR" size={16} stroke={2.6} /></button>}
  </div>
);

function Mine({ goAgenda }) {
  const nav = useNav();
  const { regs, cancel, showToast } = useApp();
  const [ticket, setTicket] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const mine = EVENTS.filter((e) => regs[e.id]);
  const upcoming = mine.filter((e) => !e.past && regs[e.id] === 'registered').sort((a, b) => a.date.localeCompare(b.date));
  const history = mine.filter((e) => e.past || regs[e.id] !== 'registered').sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="pad">
      <SectionTitle>Mendatang</SectionTitle>
      {upcoming.map((e) => (
        <div key={e.id} className="card ev-row">
          <button className="ev-row-main" onClick={() => nav.push('event', { id: e.id })}>
            <DateTile iso={e.date} />
            <div className="ev-row-t">
              <span className={'overline cat-' + e.cat.replace(' ', '')}>{e.cat}</span>
              <b>{e.title}</b>
              <small>{dlong(e.date)} · {e.time}</small>
              {statusBadge(regs[e.id])}
            </div>
          </button>
          <div className="ev-actions">
            <button className="act primary" onClick={() => setTicket(e)}><Icon name="qr" size={20} /> Tunjukkan kartu</button>
            <button className="act" onClick={() => setConfirm(e)}>Batalkan pendaftaran</button>
          </div>
        </div>
      ))}
      {!upcoming.length && (
        <Empty
          card
          icon="calendar"
          t="Belum ada kegiatan terdaftar"
          s="Anda belum mendaftar kegiatan mendatang. Pilih touring, riding clinic, atau kopdar di tab Agenda."
          action="Jelajahi Agenda"
          onAction={goAgenda}
        />
      )}

      <SectionTitle>Riwayat</SectionTitle>
      {history.map((e) => (
        <button key={e.id} className="card ev-row ev-row-main hist" onClick={() => nav.push('event', { id: e.id })}>
          <DateTile iso={e.date} />
          <div className="ev-row-t">
            <span className={'overline cat-' + e.cat.replace(' ', '')}>{e.cat}</span>
            <b>{e.title}</b>
            <small>{dlong(e.date)} · {e.time}</small>
            {statusBadge(regs[e.id])}
          </div>
        </button>
      ))}
      {!history.length && (
        <div className="card empty-mini">
          <span className="row-ic"><Icon name="ticket" size={20} /></span>
          <div>
            <b>Belum ada riwayat kegiatan</b>
            <small>Kegiatan yang selesai atau dibatalkan akan tercatat di sini.</small>
          </div>
        </div>
      )}
      <div className="safe-gap" />

      <TicketSheet ev={ticket} onClose={() => setTicket(null)} />
      <Sheet open={!!confirm} onClose={() => setConfirm(null)} title="Batalkan pendaftaran?">
        {confirm && (
          <div className="sheet-pad">
            <p className="body">Anda akan membatalkan pendaftaran <b>{confirm.title}</b>. {confirm.price > 0 ? 'Refund mengikuti kebijakan kegiatan.' : 'Anda dapat mendaftar lagi selama kuota tersedia.'}</p>
            <div className="btn-row">
              <button className="btn ghost" onClick={() => setConfirm(null)}>Tidak</button>
              <button className="btn danger" onClick={() => { cancel(confirm.id); setConfirm(null); showToast('Pendaftaran dibatalkan', 'info'); }}>Ya, batalkan</button>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
}

export default function Events() {
  const [tab, setTab] = useState('Agenda');
  return (
    <>
      <Header title="Kegiatan" tabs={['Agenda', 'Kegiatan Saya']} tab={tab} onTab={setTab} />
      <div className="scroll" key={tab}>{tab === 'Agenda' ? <Agenda /> : <Mine goAgenda={() => setTab('Agenda')} />}<div className="safe-gap" /></div>
    </>
  );
}

const METHODS = [
  { id: 'qris', n: 'QRIS', s: 'Semua e-wallet & m-banking', i: 'qr' },
  { id: 'va', n: 'Virtual Account', s: 'BCA, Mandiri, BNI, BRI', i: 'wallet' },
  { id: 'ewallet', n: 'E-Wallet', s: 'GoPay, OVO, DANA, ShopeePay', i: 'phone' },
];

export function EventDetail({ id }) {
  const nav = useNav();
  const { regs, register, cancel, showToast } = useApp();
  const ev = EVENTS.find((e) => e.id === id);
  const [pay, setPay] = useState(false);
  const [method, setMethod] = useState('qris');
  const [busy, setBusy] = useState(false);
  const [ticket, setTicket] = useState(null);
  const st = regs[id];
  const left = ev.quota - ev.taken;
  const pct = Math.min(100, (ev.taken / ev.quota) * 100);
  const fee = ev.price ? 5000 : 0;

  const doRegister = () => { if (ev.price === 0) { register(id); showToast('Pendaftaran berhasil!'); } else setPay(true); };
  const doPay = () => {
    setBusy(true);
    setTimeout(() => { setBusy(false); setPay(false); register(id); showToast('Pembayaran berhasil · Anda terdaftar'); }, 1400);
  };

  let cta;
  if (ev.past) cta = <button className="btn block" disabled>Kegiatan telah selesai</button>;
  else if (st === 'registered') cta = (
    <div className="btn-row">
      <button className="btn ghost" onClick={() => cancel(id)}>Batalkan</button>
      <button className="btn block" onClick={() => setTicket(ev)}><Icon name="qr" size={20} /> Tunjukkan kartu</button>
    </div>
  );
  else if (left <= 0) cta = <button className="btn block" disabled>Kuota penuh</button>;
  else cta = <button className="btn block" onClick={doRegister}>{ev.price === 0 ? 'Daftar gratis' : `Daftar · ${idr(ev.price)}`}</button>;

  return (
    <div className="detail">
      <div className="scroll">
        <div className="d-hero">
          <img src={'img/' + ev.img} alt="" />
          <div className="d-shade" />
          <button className="icon-btn glass back" onClick={nav.pop} aria-label="Kembali"><Icon name="chevL" /></button>
          <div className="d-hero-t">
            <span className="tag">{ev.cat}</span>
            <h1>{ev.title}</h1>
          </div>
        </div>
        <div className="d-body">
          <div className="d-status">{statusBadge(st)}</div>
          <div className="info-grid">
            <div><Icon name="calendar" size={20} /><small>Tanggal</small><b>{dlong(ev.date)}</b></div>
            <div><Icon name="clock" size={20} /><small>Waktu</small><b>{ev.time}</b></div>
            <div><Icon name="pin" size={20} /><small>Lokasi</small><b>{ev.place}</b></div>
            <div><Icon name="money" size={20} /><small>Biaya</small><b className={ev.price ? '' : 'free'}>{idr(ev.price)}</b></div>
          </div>
          {!ev.past && (
            <div className="quota">
              <div className="quota-t"><b>{left > 0 ? `Sisa ${left} kursi` : 'Kuota penuh'}</b><small>{ev.taken}/{ev.quota} terisi</small></div>
              <div className="quota-bar"><i style={{ width: pct + '%' }} className={pct > 85 ? 'hot' : ''} /></div>
            </div>
          )}
          <h3 className="d-h">Tentang kegiatan</h3>
          <p className="body">{ev.desc}</p>
          <p className="body venue"><Icon name="pin" size={16} /> {ev.venue}</p>
          {ev.info.length > 0 && (
            <>
              <h3 className="d-h">Ketentuan &amp; info</h3>
              <ul className="checks">{ev.info.map((t) => <li key={t}><Icon name="check" size={16} stroke={3} />{t}</li>)}</ul>
            </>
          )}
          <div className="safe-gap" style={{ height: 110 }} />
        </div>
      </div>
      <div className="d-cta">{cta}</div>

      <Sheet open={pay} onClose={() => !busy && setPay(false)} title="Pembayaran">
        <div className="sheet-pad">
          <div className="sum">
            <div><span>{ev.title}</span><b>{idr(ev.price)}</b></div>
            <div><span>Biaya layanan</span><b>{idr(fee)}</b></div>
            <div className="tot"><span>Total bayar</span><b>{idr(ev.price + fee)}</b></div>
          </div>
          <h4 className="mini">Metode pembayaran</h4>
          <div className="methods">
            {METHODS.map((m) => (
              <button key={m.id} className={'method' + (method === m.id ? ' on' : '')} onClick={() => setMethod(m.id)}>
                <span className="mi"><Icon name={m.i} size={20} /></span>
                <span><b>{m.n}</b><small>{m.s}</small></span>
                <i className="radio" />
              </button>
            ))}
          </div>
          <button className="btn block" onClick={doPay} disabled={busy}>{busy ? <span className="spin" /> : `Bayar ${idr(ev.price + fee)}`}</button>
          <p className="hint center"><Icon name="shield" size={14} /> Pembayaran aman &amp; terverifikasi otomatis</p>
        </div>
      </Sheet>
      <TicketSheet ev={ticket} onClose={() => setTicket(null)} />
    </div>
  );
}
