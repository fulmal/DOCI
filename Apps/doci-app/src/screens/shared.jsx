import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Icon } from '../icons';
import { Sheet, Badge } from '../ui';
import { MEMBER, dparts, dlong, idr } from '../data';

export function useQR(text) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    QRCode.toDataURL(text, { margin: 1, width: 360, color: { dark: '#141416', light: '#ffffff' }, errorCorrectionLevel: 'M' }).then(setUrl).catch(() => {});
  }, [text]);
  return url;
}

export function DateTile({ iso, size = 'md' }) {
  const p = dparts(iso);
  return (
    <div className={'date-tile ' + size}>
      <b>{p.d}</b><span>{p.m}</span>
    </div>
  );
}

export function Bike({ style }) {
  return <img className="bike" src="img/bike.png" alt="" style={style} draggable={false} />;
}

export function MemberCardSheet({ open, onClose }) {
  const qr = useQR(`DOCI|${MEMBER.no}|${MEMBER.name}`);
  return (
    <Sheet open={open} onClose={onClose} title="Kartu Member">
      <div className="mcard">
        <div className="mcard-bg" style={{ backgroundImage: 'url(img/card-bg.png)' }} />
        <div className="mcard-top">
          <img src="img/logo-horizontal-white.png" alt="DOC Indonesia" />
          <Badge kind="ok">Aktif</Badge>
        </div>
        <div className="mcard-body">
          <div>
            <small>NAMA MEMBER</small>
            <b className="mcard-name">{MEMBER.name}</b>
            <div className="mcard-meta">
              <div><small>NO. MEMBER</small><b className="mono">{MEMBER.no}</b></div>
              <div><small>CHAPTER</small><b>{MEMBER.chapter}</b></div>
              <div><small>MOTOR</small><b>{MEMBER.bike}</b></div>
              <div><small>BERLAKU HINGGA</small><b>{MEMBER.validUntil}</b></div>
            </div>
          </div>
          <div className="mcard-qr">{qr && <img src={qr} alt="QR member" />}</div>
        </div>
      </div>
      <p className="hint center">Tunjukkan kode QR kepada panitia untuk verifikasi member.</p>
    </Sheet>
  );
}

export function TicketSheet({ ev, onClose }) {
  const qr = useQR(ev ? `DOCI-EVT|${ev.id}|${MEMBER.no}` : 'x');
  return (
    <Sheet open={!!ev} onClose={onClose} title="Kartu Peserta">
      {ev && (
        <div className="ticket">
          <div className="ticket-head">
            <span className="overline">{ev.cat}</span>
            <h4>{ev.title}</h4>
            <p><Icon name="calendar" size={14} /> {dlong(ev.date)} · {ev.time}</p>
            <p><Icon name="pin" size={14} /> {ev.place}</p>
          </div>
          <div className="ticket-cut"><i /><span /><i /></div>
          <div className="ticket-body">
            <div className="ticket-qr">{qr && <img src={qr} alt="QR peserta" />}</div>
            <b>{MEMBER.name}</b>
            <small className="mono">{MEMBER.no}</small>
            <Badge kind="ok">Terdaftar</Badge>
          </div>
        </div>
      )}
      <p className="hint center">Perlihatkan QR ini kepada panitia saat check-in.</p>
    </Sheet>
  );
}

export function EventCardBig({ ev, onClick, regStatus }) {
  const free = ev.price === 0;
  return (
    <button className="ev-big" onClick={onClick}>
      <img src={'img/' + ev.img} alt="" loading="lazy" />
      <div className="ev-shade" />
      <DateTile iso={ev.date} />
      <span className="ev-cat">{ev.cat}</span>
      {regStatus === 'registered' && <span className="ev-reg"><Icon name="check" size={12} stroke={3} /> Terdaftar</span>}
      <div className="ev-info">
        <h3>{ev.title}</h3>
        <div className="ev-meta">
          <span><Icon name="pin" size={15} /> {ev.place} · {dparts(ev.date).d} {dparts(ev.date).ml} {dparts(ev.date).y} · {ev.time.replace('WIB', '').trim()}</span>
          <b className={free ? 'free' : ''}>{idr(ev.price)}</b>
        </div>
      </div>
    </button>
  );
}

/* Hook untuk scroll-reveal ringan */
export function useReveal() {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.1 });
    el.querySelectorAll('.rv').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}
