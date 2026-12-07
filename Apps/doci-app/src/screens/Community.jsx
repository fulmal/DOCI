import { useRef, useState } from 'react';
import { Icon } from '../icons';
import { Header, Chips, Sheet, Avatar, Badge, useNav } from '../ui';
import { useApp } from '../store';
import { NEWS, ALBUMS, DIRECTORY, CHAPTERS } from '../data';
import { Empty } from './Events';

function News() {
  const nav = useNav();
  const [first, ...rest] = NEWS;
  return (
    <div className="pad stack">
      <button className="news-hero" onClick={() => nav.push('news', { id: first.id })}>
        <img src={'img/' + first.img} alt="" />
        <div className="ev-shade" />
        <div className="news-hero-t">
          <span className="tag">{first.cat}</span>
          <h3>{first.title}</h3>
          <small>{first.date}</small>
        </div>
      </button>
      {rest.map((n) => (
        <button key={n.id} className="card news-row" onClick={() => nav.push('news', { id: n.id })}>
          <img src={'img/' + n.img} alt="" loading="lazy" />
          <div>
            <span className="overline red">{n.cat}</span>
            <b>{n.title}</b>
            <small>{n.date}</small>
          </div>
        </button>
      ))}
    </div>
  );
}

export function NewsDetail({ id }) {
  const nav = useNav();
  const n = NEWS.find((x) => x.id === id);
  return (
    <div className="detail">
      <div className="scroll">
        <div className="d-hero short">
          <img src={'img/' + n.img} alt="" />
          <div className="d-shade" />
          <button className="icon-btn glass back" onClick={nav.pop} aria-label="Kembali"><Icon name="chevL" /></button>
        </div>
        <div className="d-body pull">
          <span className="overline red">{n.cat} · {n.date}</span>
          <h1 className="art-title">{n.title}</h1>
          {n.body.map((p, i) => <p key={i} className="body art">{p}</p>)}
        </div>
      </div>
    </div>
  );
}

function AlbumPicker({ value, onChange, withAll = true, label = 'Album' }) {
  const [open, setOpen] = useState(false);
  const opts = withAll ? ['Semua album', ...ALBUMS] : ALBUMS;
  return (
    <>
      <button className="select" onClick={() => setOpen(true)}>
        <span><small>{label}</small><b>{value}</b></span>
        <Icon name="chevD" size={20} />
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Pilih album">
        <div className="sheet-pad opt-list">
          {opts.map((o) => (
            <button key={o} className={value === o ? 'on' : ''} onClick={() => { onChange(o); setOpen(false); }}>
              {o}{value === o && <Icon name="check" size={18} stroke={2.6} />}
            </button>
          ))}
        </div>
      </Sheet>
    </>
  );
}

function Gallery() {
  const { gallery, setGallery, showToast } = useApp();
  const [type, setType] = useState('Semua');
  const [album, setAlbum] = useState('Semua album');
  const [cols, setCols] = useState(3);
  const [view, setView] = useState(null);
  const [up, setUp] = useState(false);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [upAlbum, setUpAlbum] = useState(ALBUMS[0]);
  const input = useRef();

  const list = gallery.filter((g) => (type === 'Semua' || (type === 'Foto' ? g.type === 'photo' : g.type === 'video')) && (album === 'Semua album' || g.album === album));

  const pick = (e) => { const f = e.target.files?.[0]; if (f) { setFile({ url: URL.createObjectURL(f), type: f.type.startsWith('video') ? 'video' : 'photo', name: f.name }); } };
  const submit = () => {
    if (!file) return;
    setGallery((g) => [{ id: 'u' + Date.now(), type: file.type, album: upAlbum, src: file.url, title: title || file.name, by: 'Anda', mine: true }, ...g]);
    setUp(false); setFile(null); setTitle('');
    showToast('Berhasil diunggah · menunggu tinjauan admin');
  };

  return (
    <>
      <div className="filters between">
        <div className="chips">
          {['Semua', 'Foto', 'Video'].map((c) => <button key={c} className={'chip' + (type === c ? ' on' : '')} onClick={() => setType(c)}>{c}</button>)}
        </div>
        <button className="icon-btn soft" onClick={() => setCols(cols === 3 ? 2 : 3)} aria-label="Ubah tampilan grid"><Icon name="image" size={22} /></button>
      </div>
      <div className="pad tight"><AlbumPicker value={album} onChange={setAlbum} /></div>
      <div className={'grid g' + cols}>
        {list.map((g) => (
          <button key={g.id} className="gtile" onClick={() => setView(g)}>
            {g.type === 'video' && g.mine ? <video src={g.src} muted /> : <img src={g.src} alt={g.title} loading="lazy" />}
            {g.type === 'video' && <span className="play"><Icon name="play" size={16} /></span>}
            {g.mine && <span className="mine">Ditinjau</span>}
          </button>
        ))}
      </div>
      {!list.length && <Empty icon="image" t="Belum ada media" s="Jadilah yang pertama mengunggah di album ini." />}
      <div className="safe-gap" style={{ height: 90 }} />

      <button className="fab" onClick={() => setUp(true)}><Icon name="upload" size={22} /> Unggah</button>

      {view && (
        <div className="lightbox" onClick={() => setView(null)}>
          <button className="icon-btn glass close" aria-label="Tutup"><Icon name="close" /></button>
          {view.type === 'video' && view.mine ? <video src={view.src} controls autoPlay onClick={(e) => e.stopPropagation()} /> : <img src={view.src} alt={view.title} onClick={(e) => e.stopPropagation()} />}
          <div className="lb-cap" onClick={(e) => e.stopPropagation()}>
            <b>{view.title}</b>
            <small>{view.album} · oleh {view.by}</small>
          </div>
        </div>
      )}

      <Sheet open={up} onClose={() => setUp(false)} title="Unggah dokumentasi">
        <div className="sheet-pad">
          <input ref={input} type="file" accept="image/*,video/*" hidden onChange={pick} />
          <button className={'drop' + (file ? ' has' : '')} onClick={() => input.current.click()}>
            {file ? (file.type === 'video' ? <video src={file.url} muted /> : <img src={file.url} alt="Pratinjau" />) : (<><span><Icon name="upload" size={28} /></span><b>Pilih foto atau video</b><small>JPG, PNG, MP4 · maks 100 MB</small></>)}
          </button>
          <label className="field"><span>Judul</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Sunset di jalur pantai" /></label>
          <AlbumPicker value={upAlbum} onChange={setUpAlbum} withAll={false} label="Album tujuan" />
          <button className="btn block" disabled={!file} onClick={submit} style={{ marginTop: 16 }}>Unggah sekarang</button>
        </div>
      </Sheet>
    </>
  );
}

function Directory() {
  const [q, setQ] = useState('');
  const [ch, setCh] = useState('Semua');
  const list = DIRECTORY.filter((m) => (ch === 'Semua' || m.chapter === ch) && (m.name + m.bike).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="pad tight">
        <label className="search"><Icon name="search" size={20} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama atau motor…" /></label>
      </div>
      <div className="filters"><Chips items={['Semua', ...CHAPTERS]} value={ch} onChange={setCh} /></div>
      <div className="pad stack tight-stack">
        {list.map((m) => (
          <div key={m.id} className="card person">
            <Avatar name={m.name} size={46} />
            <div className="person-t"><b>{m.name}</b><small>{m.bike} · {m.chapter}</small></div>
            {m.role !== 'Member' && <Badge kind="red">{m.role}</Badge>}
          </div>
        ))}
        {!list.length && <Empty icon="users" t="Member tidak ditemukan" s="Coba kata kunci atau chapter lain." />}
      </div>
      <div className="safe-gap" />
    </>
  );
}

export default function Community({ sub, setSub }) {
  return (
    <>
      <Header title="Komunitas" tabs={['Berita', 'Galeri', 'Direktori']} tab={sub} onTab={setSub} />
      <div className="scroll" key={sub}>
        {sub === 'Berita' && <News />}
        {sub === 'Galeri' && <Gallery />}
        {sub === 'Direktori' && <Directory />}
        {sub === 'Berita' && <div className="safe-gap" />}
      </div>
    </>
  );
}
