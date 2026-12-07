# DOC Indonesia — Aplikasi Member (PWA)

Mobile-first app (React + Vite), bisa di-install ke layar utama (PWA).

## Menjalankan
```bash
npm install
npm run dev        # http://localhost:5173 (juga tersedia di jaringan lokal)
npm run build      # hasil di dist/
```

## Struktur
- `src/data.js` — data demo (kegiatan, berita, galeri, direktori, FAQ). Ganti dengan API.
- `src/store.jsx` — state (login, pendaftaran, notifikasi) tersimpan di localStorage.
- `src/screens/` — Home, Events, Community, Profile, Login.
- `src/styles.css` — design tokens (merah #D5001C, Montserrat + Open Sans) sesuai Design Style Guideline DOCI.

Login demo: nomor & password sudah terisi, tekan "Masuk".
