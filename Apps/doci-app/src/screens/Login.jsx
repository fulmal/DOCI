import { useState } from 'react';
import { Icon } from '../icons';
import { useApp } from '../store';

export default function Login({ onRegister }) {
  const { setAuth, showToast } = useApp();
  const [phone, setPhone] = useState('0812-3456-7890');
  const [pw, setPw] = useState('demo1234');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) return setErr('Nomor WhatsApp tidak valid');
    if (pw.length < 6) return setErr('Password minimal 6 karakter');
    setErr(''); setBusy(true);
    setTimeout(() => { setAuth(true); showToast('Selamat datang kembali, Revy!'); }, 900);
  };

  return (
    <div className="login">
      <div className="login-bg"><img src="img/hero.jpg" alt="" /><div /></div>
      <div className="login-top">
        <img src="img/logo-horizontal-white.png" alt="DOC Indonesia" />
        <h1>Ride together,<br /><em>Ducati</em> family.</h1>
        <p>Kegiatan, komunitas, dan kartu member — dalam satu aplikasi.</p>
      </div>
      <form className="login-card" onSubmit={submit}>
        <h2>Masuk</h2>
        <label className="field icon">
          <span>Nomor WhatsApp</span>
          <div><Icon name="phone" size={20} /><input inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="08xx-xxxx-xxxx" autoComplete="tel" /></div>
        </label>
        <label className="field icon">
          <span>Password</span>
          <div>
            <Icon name="lock" size={20} />
            <input type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
            <button type="button" className="eye" onClick={() => setShow(!show)} aria-label="Tampilkan password"><Icon name={show ? 'eyeOff' : 'eye'} size={20} /></button>
          </div>
        </label>
        {err && <em className="err">{err}</em>}
        <button type="button" className="link-btn forgot" onClick={() => showToast('Tautan reset dikirim ke WhatsApp', 'info')}>Lupa password?</button>
        <button className="btn block" disabled={busy}>{busy ? <span className="spin" /> : 'Masuk'}</button>
        <p className="hint center">Belum jadi member? <a href="#" onClick={(e) => { e.preventDefault(); onRegister(); }}>Daftar</a></p>
      </form>
    </div>
  );
}
