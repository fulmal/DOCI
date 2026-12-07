// Data demo — ganti dengan API backend saat integrasi.
export const TODAY = new Date('2026-12-02T12:00:00+07:00');

export const MEMBER = {
  name: 'Revy Pratama',
  short: 'Revy',
  photo: 'img/member-photo.jpg',
  no: 'DOCI-2019-0427',
  phone: '0812-3456-7890',
  chapter: 'Jakarta',
  bike: 'Panigale V4 S',
  joined: 2019,
  yearsStreak: 7,
  yearsTarget: 10,
  status: 'Aktif',
  validUntil: '31 Des 2026',
};

export const CATEGORIES = ['Touring', 'Riding', 'Track Day', 'Sosial', 'Kopdar'];

export const EVENTS = [
  {
    id: 'e1', cat: 'Touring', title: 'Touring Pantai Selatan', date: '2026-12-10',
    time: '07.00–15.00 WIB', place: 'Kota Bandung', venue: 'Titik kumpul: SPBU Pertamina Pasteur',
    price: 0, quota: 60, taken: 47, img: 'coast.jpg',
    desc: 'Ride santai menyusuri jalur pantai selatan Jawa Barat dengan pemandangan sunset yang ikonik. Dipandu road captain DOCI dan didukung tim sweeper serta mobil medis.',
    info: ['Wajib SIM C & STNK berlaku', 'Perlengkapan riding lengkap (helm, jaket, sarung tangan, sepatu)', 'Kondisi motor prima — cek rem, ban & rantai', 'Briefing dimulai 06.30 WIB di titik kumpul'],
  },
  {
    id: 'e2', cat: 'Riding', title: 'Riding Clinic: Safety & Cornering', date: '2026-12-20',
    time: '08.00–15.00 WIB', place: 'Sentul, Bogor', venue: 'Area Parkir Sirkuit Sentul',
    price: 250000, quota: 40, taken: 31, img: 'group.jpg',
    desc: 'Kelas teknik berkendara aman bersama instruktur berlisensi: posisi tubuh, pengereman, hingga cornering. Cocok untuk semua level, dari pemula hingga berpengalaman.',
    info: ['Peserta maksimal 40 orang', 'Sertifikat keikutsertaan digital', 'Sudah termasuk makan siang & dokumentasi', 'Wajib membawa motor sendiri'],
  },
  {
    id: 'e3', cat: 'Kopdar', title: 'Kopdar Malam Minggu', date: '2026-12-19',
    time: '19.00–22.00 WIB', place: 'Jakarta Selatan', venue: 'Kawasan Senopati',
    price: 0, quota: 120, taken: 64, img: 'meetup.jpg',
    desc: 'Ngopi bareng sesama Ducatisti, tukar cerita, dan pamer modifikasi. Terbuka untuk member dan satu orang tamu.',
    info: ['Gratis untuk member aktif', 'Tamu maksimal 1 orang per member', 'Parkir khusus Ducati tersedia'],
  },
  {
    id: 'e4', cat: 'Track Day', title: 'DOCI Track Day Sentul', date: '2027-01-24',
    time: '07.00–17.00 WIB', place: 'Sirkuit Sentul, Bogor', venue: 'Sirkuit Internasional Sentul',
    price: 1500000, quota: 80, taken: 52, img: 'hero.jpg',
    desc: 'Rasakan performa Ducati Anda di lintasan dengan aman. Sesi dibagi per level (Green, Yellow, Red) dengan marshal dan tim medis siaga sepanjang hari.',
    info: ['Wajib riding gear leather suit & back protector', 'Technical inspection pukul 06.00 WIB', 'Sudah termasuk 4 sesi track, makan siang & pit garage', 'Pembatalan maksimal H-7 untuk refund 80%'],
  },
  {
    id: 'e5', cat: 'Sosial', title: 'Pembagian Takjil — Ramadan 2027', date: '2027-02-27',
    time: '15.00–20.00 WIB', place: 'Jakarta', venue: 'Titik: Jl. Gatot Subroto',
    price: 200000, quota: 50, taken: 22, img: 'social.jpg',
    desc: 'Bhakti sosial tahunan DOCI. Donasi peserta disalurkan penuh untuk paket takjil dan sembako bagi masyarakat sekitar. Mari berbagi di bulan penuh berkah.',
    info: ['Biaya = donasi peserta', 'Kaos bhakti sosial edisi khusus', 'Laporan donasi dipublikasikan di aplikasi'],
  },
  // Riwayat
  {
    id: 'p1', cat: 'Riding', title: 'Riding Clinic: Safety & Cornering', date: '2026-11-29', time: '08.00–15.00 WIB',
    place: 'Sentul, Bogor', venue: 'Area Parkir Sirkuit Sentul', price: 250000, quota: 40, taken: 40, img: 'group.jpg', past: true,
    desc: 'Kelas teknik berkendara aman.', info: [],
  },
  {
    id: 'p2', cat: 'Track Day', title: 'DOCI Track Day Sentul', date: '2026-11-14', time: '07.00–17.00 WIB',
    place: 'Sirkuit Sentul, Bogor', venue: 'Sirkuit Internasional Sentul', price: 1500000, quota: 80, taken: 80, img: 'hero.jpg', past: true,
    desc: 'Track day akhir musim.', info: [],
  },
  {
    id: 'p3', cat: 'Riding', title: 'Sunmori Puncak Pass', date: '2026-10-29', time: '08.00–17.00 WIB',
    place: 'Puncak, Bogor', venue: 'Rest Area Gunung Mas', price: 0, quota: 100, taken: 88, img: 'detail.jpg', past: true,
    desc: 'Sunday morning ride ke Puncak.', info: [],
  },
];

export const INITIAL_REGS = { e1: 'registered', p1: 'cancelled', p2: 'cancelled', p3: 'checkedin' };

export const HERO_SLIDES = [
  { id: 'h1', tag: 'Sorotan', title: 'Rasakan Ducati Anda di Sirkuit', sub: 'Ikuti track day DOCI dan nikmati performa motor Anda di lintasan dengan aman.', img: 'hero.jpg', cta: 'Lihat kegiatan', event: 'e4' },
  { id: 'h2', tag: 'Segera', title: 'Touring Pantai Selatan', sub: 'Sunset ride menyusuri jalur pantai bersama 60 Ducatisti. Gratis untuk member.', img: 'coast.jpg', cta: 'Daftar sekarang', event: 'e1' },
  { id: 'h3', tag: 'Komunitas', title: 'Kopdar Malam Minggu', sub: 'Ngopi, ngobrol, dan pamer modifikasi bersama keluarga besar DOCI.', img: 'meetup.jpg', cta: 'Lihat detail', event: 'e3' },
];

export const SPONSORS = [
  { n: 'Pirelli', img: 'partner-pirelli.png' },
  { n: 'Telkomsel', img: 'partner-telkomsel.png' },
  { n: 'Pertamina', img: 'partner-pertamina.png' },
  { n: 'Bank Mandiri', img: 'partner-mandiri.png' },
  { n: 'Garuda Indonesia', img: 'partner-garuda.png' },
];

export const NEWS = [
  {
    id: 'n1', cat: 'Pengumuman', date: '30 Nov 2026', title: 'Iuran Tahunan 2027 Dibuka, Early Bird Hingga 31 Desember', img: 'meetup.jpg',
    body: ['Pengurus DOCI membuka pembayaran iuran tahunan 2027. Member yang membayar sebelum 31 Desember 2026 mendapat harga early bird dan merchandise eksklusif.', 'Pembayaran dapat dilakukan langsung melalui aplikasi dengan QRIS, virtual account, maupun e-wallet. Status keanggotaan akan diperbarui otomatis setelah pembayaran terverifikasi.', 'Member yang telah bergabung tanpa putus selama 10 tahun akan mendapat status Lifetime Member dan bebas iuran tahunan.'],
  },
  {
    id: 'n2', cat: 'Kegiatan', date: '27 Nov 2026', title: 'Recap Riding Clinic: 40 Peserta Belajar Cornering Aman', img: 'group.jpg',
    body: ['Riding Clinic DOCI sukses digelar di Sentul dan diikuti 40 peserta dari berbagai chapter. Materi mencakup posisi tubuh, teknik pengereman, serta cornering.', 'Instruktur menekankan bahwa kecepatan bukan tujuan utama, melainkan kontrol dan kebiasaan berkendara yang aman.', 'Dokumentasi lengkap tersedia di tab Galeri.'],
  },
  {
    id: 'n3', cat: 'Touring', date: '22 Nov 2026', title: 'Persiapan Touring Pantai Selatan: Checklist Motor & Perlengkapan', img: 'coast.jpg',
    body: ['Menjelang touring Pantai Selatan, road captain membagikan checklist persiapan: tekanan ban, kondisi rantai, rem, oli, serta perlengkapan darurat.', 'Peserta wajib hadir di titik kumpul 30 menit sebelum keberangkatan untuk briefing keselamatan.'],
  },
  {
    id: 'n4', cat: 'Sosial', date: '15 Nov 2026', title: 'Bhakti Sosial DOCI Salurkan 300 Paket Sembako', img: 'social.jpg',
    body: ['Bersama relawan chapter Jakarta dan Bandung, DOCI menyalurkan 300 paket sembako kepada warga terdampak. Terima kasih kepada seluruh member yang telah berdonasi.', 'Laporan lengkap penggunaan dana tersedia di menu Dokumen.'],
  },
];

export const ALBUMS = ['Touring Pantai Selatan', 'Kopdar Bulanan', 'Riding Clinic', 'Bhakti Sosial'];

export const GALLERY = [
  { id: 'g1', type: 'photo', album: 'Touring Pantai Selatan', src: 'img/coast.jpg', title: 'Golden hour di jalur pantai', by: 'Dimas' },
  { id: 'g2', type: 'photo', album: 'Riding Clinic', src: 'img/group.jpg', title: 'Foto bersama peserta clinic', by: 'Admin' },
  { id: 'g3', type: 'video', album: 'Touring Pantai Selatan', src: 'img/hero.jpg', title: 'Highlight convoy lereng gunung', by: 'Rika' },
  { id: 'g4', type: 'photo', album: 'Kopdar Bulanan', src: 'img/meetup.jpg', title: 'Deretan Panigale malam hari', by: 'Bagas' },
  { id: 'g5', type: 'photo', album: 'Bhakti Sosial', src: 'img/social.jpg', title: 'Penyerahan paket sembako', by: 'Admin' },
  { id: 'g6', type: 'photo', album: 'Kopdar Bulanan', src: 'img/detail.jpg', title: 'Custom Scrambler di garasi', by: 'Yoga' },
];

export const DIRECTORY = [
  { id: 'm1', name: 'Dimas Aryo', chapter: 'Jakarta', bike: 'Panigale V4', role: 'Ketua Chapter' },
  { id: 'm2', name: 'Rika Maharani', chapter: 'Bandung', bike: 'Monster 937', role: 'Road Captain' },
  { id: 'm3', name: 'Bagas Wibowo', chapter: 'Surabaya', bike: 'Streetfighter V2', role: 'Member' },
  { id: 'm4', name: 'Yoga Prasetyo', chapter: 'Jakarta', bike: 'Scrambler Icon', role: 'Member' },
  { id: 'm5', name: 'Putri Anindya', chapter: 'Bali', bike: 'Multistrada V4', role: 'Bendahara' },
  { id: 'm6', name: 'Fajar Nugroho', chapter: 'Yogyakarta', bike: 'Panigale V2', role: 'Member' },
  { id: 'm7', name: 'Hendra Kusuma', chapter: 'Bandung', bike: 'DesertX', role: 'Member' },
  { id: 'm8', name: 'Sinta Dewi', chapter: 'Medan', bike: 'Monster SP', role: 'Sekretaris' },
  { id: 'm9', name: 'Arif Setiawan', chapter: 'Jakarta', bike: 'Diavel V4', role: 'Member' },
  { id: 'm10', name: 'Taufik Hidayat', chapter: 'Makassar', bike: 'Hypermotard 950', role: 'Member' },
];
export const CHAPTERS = ['Jakarta', 'Bandung', 'Surabaya', 'Bali', 'Yogyakarta', 'Medan', 'Makassar'];

export const NOTIFS = [
  { id: 'a1', type: 'event', title: 'Pendaftaran Touring Pantai Selatan berhasil', text: 'Tunjukkan kartu peserta di titik kumpul pada 10 Des 2026.', time: '2 jam lalu', unread: true },
  { id: 'a2', type: 'pay', title: 'Iuran 2027 sudah dibuka', text: 'Bayar sebelum 31 Des 2026 untuk harga early bird.', time: 'Kemarin', unread: false },
  { id: 'a3', type: 'gallery', title: '12 foto baru di album Riding Clinic', text: 'Lihat dokumentasi kegiatan di tab Galeri.', time: '30 Nov', unread: false },
  { id: 'a4', type: 'event', title: 'Riding Clinic dibatalkan atas permintaan Anda', text: 'Refund 100% diproses dalam 3 hari kerja.', time: '28 Nov', unread: false },
];

export const SESSIONS = [
  { id: 's1', device: 'Perangkat ini · Chrome', loc: 'Jakarta, ID', time: 'Aktif sekarang', current: true },
  { id: 's2', device: 'iPhone 15 Pro · Safari', loc: 'Bandung, ID', time: '1 Des 2026, 19.42', current: false },
  { id: 's3', device: 'Samsung Galaxy S23 · Aplikasi', loc: 'Jakarta, ID', time: '24 Nov 2026, 08.15', current: false },
];

export const FAQ = [
  { q: 'Bagaimana cara mendaftar kegiatan?', a: 'Buka tab Kegiatan, pilih kegiatan yang diinginkan, lalu tekan tombol Daftar. Untuk kegiatan berbayar, selesaikan pembayaran dan status Anda otomatis menjadi Terdaftar.' },
  { q: 'Bagaimana cara check-in di lokasi?', a: 'Buka Kegiatan Saya, tekan “Tunjukkan kartu”, lalu perlihatkan kode QR kepada panitia untuk dipindai.' },
  { q: 'Apakah saya bisa membatalkan pendaftaran?', a: 'Bisa, selama kegiatan belum dimulai. Kebijakan refund mengikuti ketentuan masing-masing kegiatan.' },
  { q: 'Apa itu Lifetime Member?', a: 'Member yang membayar iuran tahunan tanpa putus selama 10 tahun akan bebas iuran tahunan seumur hidup.' },
  { q: 'Bagaimana cara mengunggah foto atau video?', a: 'Buka Komunitas → Galeri, tekan tombol Unggah, pilih berkas dan album tujuan. Unggahan akan ditinjau admin sebelum tayang.' },
  { q: 'Saya lupa password, apa yang harus dilakukan?', a: 'Pada layar masuk pilih “Lupa password”. Tautan reset akan dikirim ke WhatsApp yang terdaftar.' },
];

export const DOCS = [
  { id: 'd1', title: 'AD/ART DOCI', meta: 'PDF · 1,2 MB', },
  { id: 'd2', title: 'Kode Etik Berkendara', meta: 'PDF · 640 KB' },
  { id: 'd3', title: 'Laporan Keuangan 2025', meta: 'PDF · 2,4 MB' },
  { id: 'd4', title: 'Panduan Touring & Keselamatan', meta: 'PDF · 980 KB' },
];

export const idr = (n) => (n === 0 ? 'Gratis' : 'Rp ' + n.toLocaleString('id-ID'));
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
const MONL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const dparts = (iso) => { const [y, m, d] = iso.split('-').map(Number); return { d, m: MON[m - 1], ml: MONL[m - 1], y }; };
export const dlong = (iso) => { const p = dparts(iso); return `${p.d} ${p.ml} ${p.y}`; };
