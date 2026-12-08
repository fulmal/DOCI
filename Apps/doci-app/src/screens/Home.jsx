import { useEffect, useRef, useState } from 'react';
import { Icon } from '../icons';
import { SectionTitle, useNav, Badge } from '../ui';
import { useApp } from '../store';
import { HERO_SLIDES, MEMBER, SPONSORS, EVENTS, NEWS, TODAY, dlong } from '../data';
import { Bike, DateTile, MemberCardSheet } from './shared';

function Hero() {
  const nav = useNav();
  const [i, setI] = useState(0);
  const startX = useRef(null);
  const timer = useRef();

  const reset = () => { clearInterval(timer.current); timer.current = setInterval(() => setI((x) => (x + 1) % HERO_SLIDES.length), 5500); };
  useEffect(() => { reset(); return () => clearInterval(timer.current); }, []);
  const go = (n) => { setI((n + HERO_SLIDES.length) % HERO_SLIDES.length); reset(); };

  return (
    <section className="hero"
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { if (startX.current == null) return; const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); startX.current = null; }}>
      {HERO_SLIDES.map((s, k) => (
        <div key={s.id} className={'hero-slide' + (k === i ? ' on' : '')} aria-hidden={k !== i}>
          <img src={'img/' + s.img} alt="" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <span className="overline red">{s.tag}</span>
            <h2>{s.title}</h2>
            <p>{s.sub}</p>
            <button className="hero-cta" onClick={() => nav.push('event', { id: s.event })}>{s.cta} <Icon name="chevR" size={16} stroke={2.6} /></button>
          </div>
        </div>
      ))}
      <div className="dots">
        {HERO_SLIDES.map((s, k) => <button key={s.id} className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={`Slide ${k + 1}`} />)}
      </div>
    </section>
  );
}

function Lifetime() {
  const [go, setGo] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGo(true), 250); return () => clearTimeout(t); }, []);
  const pct = (MEMBER.yearsStreak / MEMBER.yearsTarget) * 100;
  const left = MEMBER.yearsTarget - MEMBER.yearsStreak;
  return (
    <div className="card life">
      <div className="life-head">
        <span className="overline dark"><Icon name="flag" size={15} /> Menuju Lifetime Member</span>
        <b className="num">{MEMBER.yearsStreak}<em>/{MEMBER.yearsTarget} tahun</em></b>
      </div>
      <div className="life-scene">
        <svg className="life-hills" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40V26L40 14l34 14 38-18 46 22 40-12 46 16 56-14v22z" fill="#e8eaee" />
          <g fill="#cfe3d6">{[18, 52, 96, 134, 178, 214, 250, 284].map((x) => <path key={x} d={`M${x} 40 l5 -16 l5 16z`} />)}</g>
        </svg>
        <div className="life-track"><div className="life-fill" style={{ width: go ? pct + '%' : '0%' }} /></div>
        <div className="life-bike" style={{ left: go ? `calc(${pct}% - 54px)` : '-54px' }}><Bike /></div>
        <div className="life-flag"><img src="img/logo-square-white.png" alt="Logo DOC" draggable={false} /></div>
        <div className="life-ticks">{Array.from({ length: 10 }, (_, k) => <i key={k} className={k < MEMBER.yearsStreak ? 'on' : ''} />)}</div>
      </div>
      <p className="muted-t">{left} tahun lagi tanpa putus, lalu <b>bebas iuran tahunan</b>.</p>
    </div>
  );
}

export default function Home({ goTab }) {
  const nav = useNav();
  const { regs, unread, photo } = useApp();
  const [card, setCard] = useState(false);
  const hdrRef = useRef();
  const onScroll = (e) => {
    const p = Math.min(1, Math.max(0, e.currentTarget.scrollTop / 130));
    hdrRef.current?.style.setProperty('--p', p.toFixed(3));
  };
  const upcoming = EVENTS.filter((e) => !e.past && regs[e.id] === 'registered').sort((a, b) => a.date.localeCompare(b.date))[0];
  const days = upcoming ? Math.max(0, Math.ceil((new Date(upcoming.date + 'T07:00:00+07:00') - TODAY) / 864e5)) : 0;

  const quick = [
    { i: 'idcardFill', t: 'Kartu', c: 'green', f: () => setCard(true) },
    { i: 'calendarFill', t: 'Kegiatan', c: 'yellow', f: () => goTab('Kegiatan') },
    { i: 'bagFill', t: 'Merch', c: 'red', f: () => nav.push('merch') },
    { i: 'userPlusFill', t: 'Ajak', c: 'blue', f: () => nav.push('invite') },
    { i: 'receiptFill', t: 'Tagihan', c: 'purple', f: () => nav.push('bills'), dot: true },
  ];

  return (
    <>
      <header ref={hdrRef} className="hero-top">
        <div className="hdr-bg">
          <div className="hdr-line" />
        </div>
        <span className="hero-logo">
          <img className="logo-w" src="img/logo-horizontal-white.png" alt="DOC Indonesia" style={{ height: 30, width: 'auto', display: 'block' }} />
          <img className="logo-r" src="img/logo-horizontal-red.png" alt="" style={{ height: 30, width: 'auto', display: 'block' }} aria-hidden="true" />
        </span>
        <button className="icon-btn notif-btn" onClick={() => nav.push('notif')} aria-label="Notifikasi">
          <span className="bell-w"><Icon name="bell" size={24} /></span>
          <span className="bell-d"><Icon name="bell" size={24} /></span>
          {unread > 0 && <span className="dot-badge">{unread}</span>}
        </button>
      </header>
      <div className="scroll home" onScroll={onScroll}>
        <Hero />
        <div className="home-sheet">
        <div className="welcome">
          <button className="welcome-avatar" onClick={() => goTab('Profil')} aria-label="Buka profil">
            <img src={photo} alt={MEMBER.name} />
          </button>
          <div className="welcome-copy">
            <div className="welcome-top">
              <span className="overline red">Selamat datang</span>
              <Badge kind="ok">{MEMBER.status}</Badge>
            </div>
            <h1>{MEMBER.short.toUpperCase()}</h1>
            <small className="muted-t">{MEMBER.no} · Chapter {MEMBER.chapter}</small>
          </div>
        </div>

        <Lifetime />

        <div className="sponsor-sec">
          <span className="sponsor-lbl">Sponsor &amp; Partner</span>
          <div className="sponsors-wrap">
            <div className="sponsors-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="sponsors" aria-hidden={dup === 1 || undefined}>
                  {SPONSORS.map((s) => (
                    <div key={s.n} className="sponsor"><img src={'img/' + s.img} alt={dup ? '' : s.n} /></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hscroll quick">
          {quick.map((q) => (
            <button key={q.t} onClick={q.f}>
              <span className={'quick-ic q-' + q.c}><Icon name={q.i} size={28} />{q.dot && <i className="qdot" />}</span>
              <small>{q.t}</small>
            </button>
          ))}
        </div>

        <SectionTitle action="Semua" onAction={() => goTab('Kegiatan')}>Kegiatan Anda</SectionTitle>
        {upcoming ? (
          <button className="card next" onClick={() => nav.push('event', { id: upcoming.id })}>
            <DateTile iso={upcoming.date} />
            <div className="next-t">
              <span className="overline">{upcoming.cat}</span>
              <b>{upcoming.title}</b>
              <small><Icon name="clock" size={13} /> {dlong(upcoming.date)} · {upcoming.time}</small>
            </div>
            <div className="countdown"><b>{days}</b><small>hari lagi</small></div>
          </button>
        ) : (
          <button className="card next" onClick={() => goTab('Kegiatan')}>
            <span className="next-ic"><Icon name="calendar" size={24} /></span>
            <div className="next-t">
              <span className="overline red">Belum terdaftar</span>
              <b>Belum ada kegiatan mendatang</b>
              <small>Pilih touring, riding clinic, atau kopdar DOCI.</small>
            </div>
            <span className="next-go">Daftar <Icon name="chevR" size={14} stroke={2.6} /></span>
          </button>
        )}

        <SectionTitle action="Lihat semua" onAction={() => goTab('Komunitas', 'Berita')}>Berita Terbaru</SectionTitle>
        <div className="hscroll">
          {NEWS.map((n) => (
            <button key={n.id} className="news-chip" onClick={() => nav.push('news', { id: n.id })}>
              <img src={'img/' + n.img} alt="" loading="lazy" />
              <span className="overline red">{n.cat}</span>
              <b>{n.title}</b>
              <small>{n.date}</small>
            </button>
          ))}
        </div>

        <div className="safe-gap" />
      </div>
      <MemberCardSheet open={card} onClose={() => setCard(false)} />
      </div>
    </>
  );
}
