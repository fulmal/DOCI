import { useEffect, useRef, useState } from 'react';
import { Icon } from '../icons';
import { Badge, Sheet } from '../ui';
import { useApp } from '../store';
import { CHAPTERS, idr } from '../data';
import { useQR } from './shared';

const MODELS = ['Panigale V4', 'Panigale V2', 'Streetfighter V4', 'Streetfighter V2', 'Monster', 'Multistrada V4', 'DesertX', 'Hypermotard', 'Diavel V4', 'SuperSport', 'Scrambler', 'Lainnya'];
const RELS = ['Istri', 'Suami', 'Orang Tua', 'Saudara', 'Anak', 'Teman', 'Lainnya'];
const METHODS = [
  { id: 'qris', n: 'QRIS', s: 'Semua e-wallet & m-banking', i: 'qr' },
  { id: 'va', n: 'Virtual Account', s: 'BCA, Mandiri, BNI, BRI', i: 'wallet' },
  { id: 'ewallet', n: 'E-Wallet', s: 'GoPay, OVO, DANA, ShopeePay', i: 'phone' },
];
const REG_TYPES = [
  {
    id: 'new',
    label: 'Member baru',
    sub: 'Pendaftaran anggota baru DOC Indonesia',
    term: 'Pendaftaran + iuran 12 bulan pertama',
    price: 1500000,
    priceLabel: 'Rp 1.500.000',
    summary: 'Paket lengkap untuk pemilik Ducati yang baru bergabung sebagai anggota resmi DOC Indonesia.',
    benefits: [
      'Kartu Member Digital & kode QR verifikasi resmi DOCI',
      'Sudah termasuk biaya pendaftaran + iuran 12 bulan pertama',
      'Akses penuh kegiatan Touring, Riding Clinic, Track Day & Komunitas',
      'Merchandise selamat datang resmi DOC Indonesia',
    ],
    reqs: [
      'Kode referensi (6 karakter) dari pengurus atau member aktif',
      'Nomor WhatsApp aktif untuk verifikasi OTP',
      'Foto KTP, SIM C aktif, dan foto STNK Ducati (maks. 5 motor)',
    ],
    meta: '7 langkah · Pembayaran otomatis',
  },
  {
    id: 'renew',
    label: 'Perpanjangan member lama',
    sub: 'Perpanjang masa aktif & iuran tahunan',
    term: 'Early Bird 2027 · berlaku 12 bulan',
    price: 750000,
    oldPrice: 900000,
    priceLabel: 'Rp 750.000',
    badge: 'Hemat Rp 150rb',
    summary: 'Perpanjangan keanggotaan tahunan bagi member yang sudah terdaftar di DOC Indonesia.',
    benefits: [
      'Perpanjangan status keanggotaan aktif selama 12 bulan penuh',
      'Harga promo Early Bird Rp 750.000 (tarif normal Rp 900.000)',
      'Menjaga streak tahun berturut-turut menuju Lifetime Member',
    ],
    reqs: [
      'Nomor WhatsApp terdaftar untuk verifikasi OTP',
      'Nomor Member DOCI lama (mis. DOCI-2019-0427)',
    ],
    meta: '4 langkah · Verifikasi instan',
  },
  {
    id: 'lifetime',
    label: 'Lifetime member (member lama)',
    sub: 'Pengajuan status bebas iuran 10 tahun',
    term: 'Aktif minimal 10 tahun berturut-turut',
    price: 0,
    priceLabel: 'Gratis',
    badge: 'Bebas iuran',
    summary: 'Status kehormatan bagi member setia DOCI dengan keanggotaan aktif minimal 10 tahun tanpa putus.',
    benefits: [
      'Bebas biaya iuran tahunan DOC Indonesia seumur hidup',
      'Badge & status Lifetime Member pada profil dan kartu digital',
      'Akses penuh seluruh kegiatan & prioritas check-in event',
    ],
    reqs: [
      'Nomor WhatsApp & nomor member lama untuk verifikasi OTP',
      'Tahun bergabung ≤ 2017 (minimal 10 tahun aktif)',
      'Foto kartu member lama atau bukti keanggotaan terdahulu',
    ],
    meta: '4 langkah · Tanpa biaya',
  },
];
const STEPS_BY_TYPE = {
  new: [
    { key: 'ref', t: 'Kode Referensi', s: 'Masukkan 6 digit kode referensi kombinasi huruf dan angka.', short: 'Referensi' },
    { key: 'otp', t: 'Verifikasi Nomor Telepon', s: 'Nomor telepon menjadi identitas utama akun Anda.', short: 'Verifikasi' },
    { key: 'personal', t: 'Data Pribadi', s: 'Isi data sesuai identitas. Hanya data yang benar-benar diperlukan.', short: 'Data Pribadi' },
    { key: 'vehicles', t: 'Data Kendaraan', s: 'Beritahu kami Ducati yang Anda kendarai.', short: 'Kendaraan' },
    { key: 'docs', t: 'Chapter & Dokumen', s: 'Pilih chapter terdekat dan unggah dokumen persyaratan.', short: 'Dokumen' },
    { key: 'agree', t: 'Persetujuan', s: 'Baca dan setujui ketentuan berikut untuk melanjutkan.', short: 'Persetujuan' },
    { key: 'summary', t: 'Ringkasan & Biaya', s: 'Periksa kembali data Anda sebelum membayar.', short: 'Bayar' },
  ],
  renew: [
    { key: 'otp', t: 'Verifikasi Nomor Telepon', s: 'Masukkan nomor WhatsApp yang terdaftar untuk perpanjangan.', short: 'Verifikasi' },
    { key: 'renewInfo', t: 'Konfirmasi Data Member', s: 'Periksa identitas keanggotaan dan pilih paket perpanjangan.', short: 'Data' },
    { key: 'agree', t: 'Persetujuan', s: 'Konfirmasi ketentuan perpanjangan keanggotaan DOCI.', short: 'Persetujuan' },
    { key: 'summary', t: 'Ringkasan & Biaya', s: 'Periksa kembali rincian perpanjangan sebelum membayar.', short: 'Bayar' },
  ],
  lifetime: [
    { key: 'otp', t: 'Verifikasi Nomor Telepon', s: 'Verifikasi nomor WhatsApp terdaftar untuk pengajuan Lifetime.', short: 'Verifikasi' },
    { key: 'lifetimeInfo', t: 'Kelayakan Lifetime Member', s: 'Pastikan keanggotaan aktif minimal 10 tahun tanpa putus.', short: 'Kelayakan' },
    { key: 'agree', t: 'Persetujuan', s: 'Baca dan setujui pernyataan pengajuan Lifetime Member.', short: 'Persetujuan' },
    { key: 'summary', t: 'Ringkasan & Pengajuan', s: 'Periksa kembali pengajuan sebelum dikirim ke pengurus.', short: 'Kirim' },
  ],
};

const MAX_VEH = 5;
const STNK_RULE = { maxBytes: 5 * 1024 * 1024, minBytes: 15 * 1024, minShort: 480, minLong: 800 };
const plateKey = (p) => String(p || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const plateOk = (p) => /^[A-Z]{1,2}\d{1,4}[A-Z]{0,3}$/.test(plateKey(p));
const plateFmt = (p) => { const m = plateKey(p).match(/^([A-Z]{1,2})(\d{1,4})([A-Z]{0,3})$/); return m ? [m[1], m[2], m[3]].filter(Boolean).join(' ') : String(p || '').toUpperCase().trim(); };
const newVeh = () => ({ id: 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), model: '', year: '', color: '', plate: '', chassis: '', engine: '', stnk: null });

const INITIAL_DRAFT = {
  regType: 'new',
  refCode: '',
  phone: '',
  verifiedPhone: '',
  memberNo: '',
  renewPlan: 'early',
  fullName: '',
  birth: '',
  city: '',
  bloodType: '',
  email: '',
  emergName: '',
  emergRel: '',
  emergPhone: '',
  pw: '',
  pw2: '',
  photo: '',
  photoName: '',
  joinYear: '2016',
  lifetimeCard: null,
  vehicles: [newVeh()],
  chapter: '',
  referral: '',
  reason: '',
  docKtp: null,
  docSim: null,
  agree: { agreeArt: false, agreeEtik: false, agreePriv: false, agreeTruth: false },
};

const loadDraft = () => {
  try {
    const raw = JSON.parse(localStorage.getItem('doci_reg_draft') || 'null');
    if (!raw || typeof raw !== 'object') return { ...INITIAL_DRAFT, vehicles: [newVeh()] };
    return { ...INITIAL_DRAFT, ...raw, agree: { ...INITIAL_DRAFT.agree, ...(raw.agree || {}) }, vehicles: Array.isArray(raw.vehicles) && raw.vehicles.length ? raw.vehicles : [newVeh()] };
  } catch {
    return { ...INITIAL_DRAFT, vehicles: [newVeh()] };
  }
};

function makeDemoDoc(title, sub) {
  const c = document.createElement('canvas');
  c.width = 900; c.height = 560;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#F7F8FA';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#D5001C';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, c.width - 48, c.height - 48);
  ctx.fillStyle = '#141416';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(title, 64, 118);
  ctx.fillStyle = '#5A5F6B';
  ctx.font = '24px sans-serif';
  ctx.fillText(sub, 64, 174);
  ctx.fillText('DOC Indonesia · Dokumen Simulasi Verifikasi', 64, 224);
  ctx.fillStyle = '#E6E8EC';
  for (let i = 0; i < 4; i++) ctx.fillRect(64, 276 + i * 48, 520 - i * 60, 22);
  return { name: title.toLowerCase().replace(/\s+/g, '-') + '-contoh.jpg', size: 245760, w: 900, h: 560, thumb: c.toDataURL('image/jpeg', 0.8), warns: [] };
}

async function checkStnkFile(file) {
  const mb = (file.size / 1048576).toFixed(1);
  if (/heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name)) return { error: 'Format HEIC belum didukung. Ubah ke JPG atau PNG.' };
  if (file.size > STNK_RULE.maxBytes) return { error: `Ukuran foto ${mb} MB melebihi batas 5 MB.` };
  if (file.size < STNK_RULE.minBytes) return { error: 'Berkas terlalu kecil untuk foto STNK. Gunakan foto asli dokumen.' };
  const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const isJpg = head[0] === 0xFF && head[1] === 0xD8 && head[2] === 0xFF;
  const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4E && head[3] === 0x47;
  if (!isJpg && !isPng) return { error: file.type === 'application/pdf' ? 'STNK harus berupa foto JPG/PNG, bukan PDF.' : 'Isi berkas bukan foto JPG/PNG yang valid.' };
  const url = URL.createObjectURL(file);
  try {
    const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; }).catch(() => null);
    if (!im) return { error: 'Foto tidak bisa dibuka. Coba pilih ulang.' };
    const w = im.naturalWidth, h = im.naturalHeight, short = Math.min(w, h), long = Math.max(w, h);
    if (short < STNK_RULE.minShort || long < STNK_RULE.minLong) return { error: `Resolusi ${w}×${h} px terlalu kecil (min. ${STNK_RULE.minLong}×${STNK_RULE.minShort} px).` };
    if (long / short > 3) return { error: 'Rasio foto terlalu memanjang. Foto seluruh lembar STNK dari atas.' };
    const sc = Math.min(1, 400 / long), cw = Math.max(8, Math.round(w * sc)), ch = Math.max(8, Math.round(h * sc));
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0, cw, ch);
    const px = cx.getImageData(0, 0, cw, ch).data, n = cw * ch, g = new Float32Array(n); let sum = 0;
    for (let i = 0, j = 0; i < n; i++, j += 4) { const v = 0.299 * px[j] + 0.587 * px[j + 1] + 0.114 * px[j + 2]; g[i] = v; sum += v; }
    const mean = sum / n; let vs = 0; for (let i = 0; i < n; i++) vs += (g[i] - mean) * (g[i] - mean); const std = Math.sqrt(vs / n);
    if (mean < 50) return { error: 'Foto terlalu gelap. Foto ulang di tempat lebih terang.' };
    if (mean > 238) return { error: 'Foto terlalu silau. Hindari pantulan lampu.' };
    if (std < 14) return { error: 'Foto polos — dokumen tidak terlihat.' };
    const warns = short < 700 ? ['Resolusi cukup rendah; pastikan nomor & nama masih terbaca jelas.'] : [];
    const ts = Math.min(1, 480 / long), tc = document.createElement('canvas'); tc.width = Math.round(w * ts); tc.height = Math.round(h * ts); tc.getContext('2d').drawImage(im, 0, 0, tc.width, tc.height);
    return { stnk: { name: file.name, size: file.size, w, h, thumb: tc.toDataURL('image/jpeg', 0.65), warns } };
  } finally {
    URL.revokeObjectURL(url);
  }
}

const FErr = ({ msg }) => msg ? <span className="reg-err" role="alert"><Icon name="alert" size={14} />{msg}</span> : null;

export default function Register({ onBack }) {
  const { setAuth, setPhoto, setRegs, showToast } = useApp();
  const [stage, setStage] = useState('type'); // 'type' | 'form' | 'pay' | 'done'
  const [stepIdx, setStepIdx] = useState(0);
  const [draft, setDraft] = useState(loadDraft);
  const [savedAt, setSavedAt] = useState('');
  const [errs, setErrs] = useState({});
  const [showPw, setShowPw] = useState(false);

  // OTP state
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpBusy, setOtpBusy] = useState(false);
  const [otpSec, setOtpSec] = useState(0);

  // Upload & modals
  const [stnkBusy, setStnkBusy] = useState({});
  const [docProg, setDocProg] = useState({});
  const [rmVeh, setRmVeh] = useState(null);
  const [docModal, setDocModal] = useState(null);
  const [typeInfo, setTypeInfo] = useState(null);

  // Payment & invoice
  const [method, setMethod] = useState('qris');
  const [payBusy, setPayBusy] = useState(false);
  const [invoice, setInvoice] = useState(null);

  const scrollRef = useRef();
  const steps = STEPS_BY_TYPE[draft.regType] || STEPS_BY_TYPE.new;
  const curStep = steps[stepIdx] || steps[0];

  const qrPay = useQR(invoice ? `DOCI-PAY|${invoice.id}|${invoice.amount}` : 'DOCI');

  useEffect(() => {
    try {
      const compact = { ...draft, photo: draft.photo && draft.photo.length < 150000 ? draft.photo : '' };
      localStorage.setItem('doci_reg_draft', JSON.stringify(compact));
      const d = new Date();
      setSavedAt(`Draft tersimpan ${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`);
    } catch { /* ignore */ }
  }, [draft]);

  useEffect(() => { scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); }, [stage, stepIdx]);

  useEffect(() => {
    if (otpSec <= 0) return;
    const t = setTimeout(() => setOtpSec((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [otpSec]);

  const setF = (key, val) => {
    setDraft((prev) => ({ ...prev, [key]: val }));
    setErrs((e) => (e[key] ? { ...e, [key]: '' } : e));
  };

  const setVehField = (id, key, val) => {
    const clean = ['plate', 'chassis', 'engine'].includes(key) ? val.toUpperCase() : val;
    setDraft((prev) => ({ ...prev, vehicles: prev.vehicles.map((v) => (v.id === id ? { ...v, [key]: clean } : v)) }));
    setErrs((e) => (e[`${id}-${key}`] ? { ...e, [`${id}-${key}`]: '' } : e));
  };

  const feeAmount = () => {
    if (draft.regType === 'new') return 1500000;
    if (draft.regType === 'renew') return draft.renewPlan === 'early' ? 750000 : 900000;
    return 0;
  };

  const handleBack = () => {
    setErrs({});
    if (stage === 'type') return onBack();
    if (stage === 'form') {
      if (stepIdx === 0) setStage('type');
      else setStepIdx((i) => i - 1);
      return;
    }
    if (stage === 'pay') { setStage('form'); return; }
    onBack();
  };

  /* ---------------- OTP handlers ---------------- */
  const sendOtp = () => {
    const digits = draft.phone.replace(/\D/g, '');
    if (digits.length < 9) { setErrs({ phone: 'Masukkan nomor WhatsApp yang valid (min. 9 digit).' }); return; }
    setErrs({});
    setOtpBusy(true);
    setTimeout(() => {
      setOtpBusy(false);
      setOtpSent(true);
      setOtpSec(30);
      showToast('Kode OTP demo dikirim: 123456', 'info');
    }, 650);
  };

  const verifyOtp = () => {
    if (otpCode.trim() !== '123456') {
      setErrs({ otp: 'Kode OTP tidak sesuai. Gunakan kode demo 123456.' });
      return false;
    }
    setF('verifiedPhone', draft.phone);
    setErrs({});
    return true;
  };

  /* ---------------- Step validation ---------------- */
  const validateAndNext = () => {
    const k = curStep.key;
    const ne = {};

    if (k === 'ref') {
      const val = draft.refCode.trim().toUpperCase();
      if (!val) ne.refCode = 'Kode referensi wajib diisi.';
      else if (!/^[A-Z0-9]{6}$/.test(val) || !/[A-Z]/.test(val) || !/[0-9]/.test(val)) ne.refCode = 'Harus persis 6 karakter kombinasi huruf & angka.';
      else setF('refCode', val);
    }

    if (k === 'otp') {
      if (draft.verifiedPhone && draft.verifiedPhone === draft.phone) {
        // already verified
      } else if (!otpSent) {
        ne.phone = 'Kirim dan verifikasi kode OTP terlebih dahulu.';
      } else if (!verifyOtp()) return;
    }

    if (k === 'personal') {
      if (draft.fullName.trim().length < 3) ne.fullName = 'Nama lengkap minimal 3 huruf.';
      if (!draft.birth) ne.birth = 'Tanggal lahir wajib diisi.';
      else if ((Date.now() - new Date(draft.birth).getTime()) / 31557600000 < 17) ne.birth = 'Usia minimal 17 tahun untuk bergabung.';
      if (!draft.city.trim()) ne.city = 'Kota domisili wajib diisi.';
      if (!draft.bloodType) ne.bloodType = 'Golongan darah wajib dipilih.';
      if (draft.email.trim() && !/^\S+@\S+\.\S+$/.test(draft.email.trim())) ne.email = 'Format email belum sesuai.';
      if (!draft.emergName.trim()) ne.emergName = 'Nama kontak darurat wajib diisi.';
      if (!draft.emergRel) ne.emergRel = 'Pilih status hubungan.';
      if (draft.emergPhone.replace(/\D/g, '').length < 9) ne.emergPhone = 'Nomor kontak darurat tidak valid.';
      if (!(draft.pw.length >= 8 && /[A-Za-z]/.test(draft.pw) && /\d/.test(draft.pw))) ne.pw = 'Password min. 8 karakter kombinasi huruf dan angka.';
      if (draft.pw2 !== draft.pw || !draft.pw2) ne.pw2 = 'Ulangi password dengan sama persis.';
    }

    if (k === 'vehicles') {
      const seen = {};
      const nextVeh = draft.vehicles.map((v, i) => {
        if (!v.model) ne[`${v.id}-model`] = 'Pilih model Ducati Anda.';
        const y = Number(v.year);
        if (!v.year || y < 1990 || y > 2027) ne[`${v.id}-year`] = 'Tahun antara 1990–2027.';
        if (!v.color.trim()) ne[`${v.id}-color`] = 'Warna wajib diisi.';
        const pk = plateKey(v.plate);
        if (!pk) ne[`${v.id}-plate`] = 'Nomor polisi wajib diisi.';
        else if (!plateOk(v.plate)) ne[`${v.id}-plate`] = 'Format plat belum sesuai (mis. B 1234 XYZ).';
        else if (seen[pk] !== undefined) ne[`${v.id}-plate`] = `Plat sama dengan Kendaraan ${seen[pk] + 1}.`;
        else seen[pk] = i;
        if (v.chassis.trim().length < 5) ne[`${v.id}-chassis`] = 'Nomor rangka min. 5 karakter.';
        if (v.engine.trim().length < 5) ne[`${v.id}-engine`] = 'Nomor mesin min. 5 karakter.';
        if (!v.stnk) ne[`${v.id}-stnk`] = 'Foto STNK wajib diunggah.';
        return { ...v, plate: pk && plateOk(v.plate) ? plateFmt(v.plate) : v.plate, chassis: v.chassis.trim().toUpperCase(), engine: v.engine.trim().toUpperCase() };
      });
      setDraft((prev) => ({ ...prev, vehicles: nextVeh }));
    }

    if (k === 'docs') {
      if (!draft.chapter) ne.chapter = 'Pilih chapter terdekat.';
      if (!draft.docKtp) ne.docKtp = 'Foto KTP wajib diunggah.';
      if (!draft.docSim) ne.docSim = 'Foto SIM C wajib diunggah.';
    }

    if (k === 'renewInfo') {
      if (draft.fullName.trim().length < 3) ne.fullName = 'Nama lengkap wajib diisi.';
      if (!draft.memberNo.trim()) ne.memberNo = 'Nomor member wajib diisi (mis. DOCI-2019-0427).';
      if (!draft.chapter) ne.chapter = 'Pilih chapter Anda.';
    }

    if (k === 'lifetimeInfo') {
      if (draft.fullName.trim().length < 3) ne.fullName = 'Nama lengkap wajib diisi.';
      if (!draft.memberNo.trim()) ne.memberNo = 'Nomor member wajib diisi.';
      const jy = Number(draft.joinYear);
      if (!draft.joinYear || jy > 2017) ne.joinYear = 'Lifetime member minimal bergabung 10 tahun (<= 2017).';
      if (!draft.chapter) ne.chapter = 'Pilih chapter Anda.';
      if (!draft.lifetimeCard) ne.lifetimeCard = 'Unggah kartu member lama atau bukti keanggotaan.';
    }

    if (k === 'agree') {
      ['agreeArt', 'agreeEtik', 'agreePriv', 'agreeTruth'].forEach((a) => { if (!draft.agree[a]) ne[a] = 'Centang untuk melanjutkan.'; });
    }

    if (Object.keys(ne).length) {
      setErrs(ne);
      showToast('Lengkapi kolom bertanda merah dulu ya', 'info');
      return;
    }

    setErrs({});
    if (k === 'summary') {
      submitSummary();
      return;
    }
    setStepIdx((i) => i + 1);
  };

  const submitSummary = () => {
    const now = new Date();
    const seq = String(Math.floor(10000 + Math.random() * 89999));
    const ym = now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0');
    const amount = feeAmount();
    const inv = {
      id: `INV/DOCI/${ym}/${seq}`,
      regNo: `REG-${ym.slice(2)}-${seq}`,
      amount,
      status: amount === 0 ? 'diterima' : 'menunggu',
      createdAt: now.toLocaleString('id-ID'),
    };
    setInvoice(inv);
    if (amount === 0) {
      setStage('done');
      showToast('Pengajuan Lifetime Member terkirim!');
    } else {
      setStage('pay');
    }
  };

  const confirmPayment = () => {
    setPayBusy(true);
    setTimeout(() => {
      setPayBusy(false);
      setInvoice((inv) => ({ ...inv, status: 'lunas', paidWith: METHODS.find((m) => m.id === method)?.n || 'QRIS' }));
      setStage('done');
      showToast('Pembayaran berhasil · pendaftaran selesai!');
    }, 1200);
  };

  const finishAndEnter = () => {
    if (draft.photo) setPhoto(draft.photo);
    if (draft.regType === 'new') setRegs({});
    localStorage.removeItem('doci_reg_draft');
    setAuth(true);
    showToast(`Selamat datang di DOC Indonesia, ${(draft.fullName || 'Revy').split(' ')[0]}!`);
  };

  const resetAndExit = () => {
    localStorage.removeItem('doci_reg_draft');
    onBack();
  };

  /* ---------------- File handlers ---------------- */
  const onPickAvatar = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return setErrs((x) => ({ ...x, photo: 'Ukuran foto maks 5 MB.' }));
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const sc = Math.min(1, 360 / Math.max(im.width, im.height));
        const cv = document.createElement('canvas'); cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        setDraft((p) => ({ ...p, photo: cv.toDataURL('image/jpeg', 0.85), photoName: f.name }));
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  };

  const onPickStnk = async (vehId, file) => {
    if (!file) return;
    setStnkBusy((s) => ({ ...s, [vehId]: true }));
    const r = await checkStnkFile(file).catch(() => ({ error: 'Foto tidak bisa diproses.' }));
    setStnkBusy((s) => ({ ...s, [vehId]: false }));
    if (r.error) {
      setErrs((e) => ({ ...e, [`${vehId}-stnk`]: r.error }));
      showToast(r.error, 'info');
      return;
    }
    setVehField(vehId, 'stnk', r.stnk);
    showToast('Foto STNK diterima');
  };

  const onPickDoc = (key, file, acceptPdf = true) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setErrs((e) => ({ ...e, [key]: 'Ukuran berkas melebihi 5 MB.' })); return; }
    const okType = acceptPdf ? /^(image\/(png|jpeg)|application\/pdf)$/.test(file.type) : /^image\/(png|jpeg)$/.test(file.type);
    if (!okType) { setErrs((e) => ({ ...e, [key]: acceptPdf ? 'Format harus JPG, PNG, atau PDF.' : 'Format harus JPG atau PNG.' })); return; }
    setErrs((e) => ({ ...e, [key]: '' }));
    let pct = 15;
    const meta = { name: file.name, size: file.size };
    setDocProg((p) => ({ ...p, [key]: pct }));
    const iv = setInterval(() => {
      pct = Math.min(100, pct + 30);
      setDocProg((p) => ({ ...p, [key]: pct }));
      if (pct >= 100) {
        clearInterval(iv);
        setF(key, meta);
      }
    }, 130);
  };

  /* ---------------- Render steps ---------------- */
  const renderStepBody = () => {
    switch (curStep.key) {
      case 'ref':
        return (
          <>
            <label className="field">
              <span>Kode Referensi <em className="req">*</em></span>
              <input
                className={errs.refCode ? 'invalid mono' : 'mono'}
                value={draft.refCode}
                maxLength={6}
                placeholder="mis. A1B2C3"
                style={{ textTransform: 'uppercase', letterSpacing: '.14em', fontWeight: 700 }}
                onChange={(e) => setF('refCode', e.target.value.toUpperCase())}
              />
              <small className="reg-help">Masukkan 6 karakter kode undangan dari pengurus atau member aktif DOCI.</small>
              <FErr msg={errs.refCode} />
            </label>
            <button type="button" className="reg-demo-pill" onClick={() => setF('refCode', 'A1B2C3')}>
              Gunakan kode contoh: <b className="mono">A1B2C3</b>
            </button>
          </>
        );

      case 'otp': {
        const isVerified = draft.verifiedPhone && draft.verifiedPhone === draft.phone;
        return (
          <>
            <div className="reg-banner info">
              <Icon name="shield" size={18} />
              <div><b>Petunjuk Verifikasi Demo</b>Masukkan nomor WhatsApp aktif Anda (mis. <code className="mono">081234567890</code>), lalu gunakan kode OTP <code className="mono">123456</code>.</div>
            </div>
            <label className="field icon">
              <span>Nomor WhatsApp <em className="req">*</em></span>
              <div className={errs.phone ? 'invalid' : ''}>
                <Icon name="phone" size={18} />
                <input
                  inputMode="tel"
                  value={draft.phone}
                  placeholder="08xx-xxxx-xxxx"
                  onChange={(e) => {
                    setF('phone', e.target.value);
                    if (draft.verifiedPhone && e.target.value !== draft.verifiedPhone) setF('verifiedPhone', '');
                    if (otpSent) { setOtpSent(false); setOtpCode(''); }
                  }}
                />
                {isVerified && <Badge kind="ok">Terverifikasi</Badge>}
              </div>
              <FErr msg={errs.phone} />
            </label>

            {!isVerified && (
              <>
                <button type="button" className="btn block ghost" onClick={sendOtp} disabled={otpBusy || otpSec > 0} style={{ marginBottom: 14 }}>
                  {otpBusy ? <span className="spin sm" style={{ borderTopColor: 'var(--red)', borderColor: '#f3c6cc' }} /> : (otpSent ? (otpSec > 0 ? `Kirim ulang OTP (${otpSec}d)` : 'Kirim ulang kode OTP') : 'Kirim kode OTP')}
                </button>
                {otpSent && (
                  <div className="reg-otp-box">
                    <label className="field" style={{ marginBottom: 8 }}>
                      <span>Masukkan 6 Digit Kode OTP <em className="req">*</em></span>
                      <input
                        className={'mono ' + (errs.otp ? 'invalid' : '')}
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="123456"
                        value={otpCode}
                        onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, '')); setErrs((x) => ({ ...x, otp: '' })); }}
                        style={{ textAlign: 'center', fontSize: 20, letterSpacing: '.35em', fontWeight: 800 }}
                      />
                      <FErr msg={errs.otp} />
                    </label>
                    <button type="button" className="reg-demo-pill" onClick={() => { setOtpCode('123456'); setErrs((x) => ({ ...x, otp: '' })); }}>
                      Isi kode OTP demo: <b className="mono">123456</b>
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        );
      }

      case 'personal': {
        const pOkLen = draft.pw.length >= 8;
        const pOkMix = /[A-Za-z]/.test(draft.pw) && /\d/.test(draft.pw);
        return (
          <>
            <label className="field">
              <span>Nama lengkap (sesuai KTP) <em className="req">*</em></span>
              <input className={errs.fullName ? 'invalid' : ''} value={draft.fullName} placeholder="mis. Raka Pratama" onChange={(e) => setF('fullName', e.target.value)} />
              <FErr msg={errs.fullName} />
            </label>
            <div className="reg-row2">
              <label className="field">
                <span>Tanggal lahir <em className="req">*</em></span>
                <input type="date" className={errs.birth ? 'invalid' : ''} value={draft.birth} onChange={(e) => setF('birth', e.target.value)} />
                <FErr msg={errs.birth} />
              </label>
              <label className="field">
                <span>Kota domisili <em className="req">*</em></span>
                <input className={errs.city ? 'invalid' : ''} value={draft.city} placeholder="Jakarta Selatan" onChange={(e) => setF('city', e.target.value)} />
                <FErr msg={errs.city} />
              </label>
            </div>
            <div className="reg-row2">
              <label className="field">
                <span>Golongan darah <em className="req">*</em></span>
                <select className={errs.bloodType ? 'invalid' : ''} value={draft.bloodType} onChange={(e) => setF('bloodType', e.target.value)}>
                  <option value="">Pilih…</option>
                  {['A', 'B', 'AB', 'O'].map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <FErr msg={errs.bloodType} />
              </label>
              <label className="field">
                <span>Email <small className="reg-opt">(opsional)</small></span>
                <input type="email" className={errs.email ? 'invalid' : ''} value={draft.email} placeholder="nama@email.com" onChange={(e) => setF('email', e.target.value)} />
                <FErr msg={errs.email} />
              </label>
            </div>

            <div className="reg-subsec">Kontak Darurat</div>
            <label className="field">
              <span>Nama kontak darurat <em className="req">*</em></span>
              <input className={errs.emergName ? 'invalid' : ''} value={draft.emergName} placeholder="mis. Dinda" onChange={(e) => setF('emergName', e.target.value)} />
              <FErr msg={errs.emergName} />
            </label>
            <div className="reg-row2">
              <label className="field">
                <span>Hubungan <em className="req">*</em></span>
                <select className={errs.emergRel ? 'invalid' : ''} value={draft.emergRel} onChange={(e) => setF('emergRel', e.target.value)}>
                  <option value="">Pilih…</option>
                  {RELS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <FErr msg={errs.emergRel} />
              </label>
              <label className="field">
                <span>No. telepon <em className="req">*</em></span>
                <input type="tel" className={errs.emergPhone ? 'invalid' : ''} value={draft.emergPhone} placeholder="08123456789" onChange={(e) => setF('emergPhone', e.target.value)} />
                <FErr msg={errs.emergPhone} />
              </label>
            </div>

            <div className="reg-subsec">Password Akun</div>
            <label className="field icon">
              <span>Password <em className="req">*</em></span>
              <div className={errs.pw ? 'invalid' : ''}>
                <Icon name="lock" size={18} />
                <input type={showPw ? 'text' : 'password'} value={draft.pw} placeholder="Min. 8 karakter" onChange={(e) => setF('pw', e.target.value)} />
                <button type="button" className="eye" onClick={() => setShowPw((s) => !s)} aria-label="Tampilkan password"><Icon name={showPw ? 'eyeOff' : 'eye'} size={18} /></button>
              </div>
              <FErr msg={errs.pw} />
            </label>
            <ul className="rules" style={{ marginTop: -4, marginBottom: 12 }}>
              <li className={pOkLen ? 'ok' : ''}><Icon name="check" size={14} stroke={3} /> Minimal 8 karakter</li>
              <li className={pOkMix ? 'ok' : ''}><Icon name="check" size={14} stroke={3} /> Kombinasi huruf &amp; angka</li>
            </ul>
            <label className="field icon">
              <span>Ulangi password <em className="req">*</em></span>
              <div className={errs.pw2 ? 'invalid' : ''}>
                <Icon name="lock" size={18} />
                <input type={showPw ? 'text' : 'password'} value={draft.pw2} placeholder="Ketik ulang password" onChange={(e) => setF('pw2', e.target.value)} />
              </div>
              <FErr msg={errs.pw2} />
            </label>

            <div className="reg-subsec">Foto Profil <small className="reg-opt">(opsional)</small></div>
            <div className="reg-photo-pick">
              <div className="reg-photo-prev">
                {draft.photo ? <img src={draft.photo} alt="" /> : <Icon name="camera" size={22} />}
              </div>
              <div className="grow">
                <label className="btn ghost sm reg-pick-btn">
                  <Icon name="upload" size={16} /> {draft.photo ? 'Ganti foto' : 'Pilih foto'}
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onPickAvatar} hidden />
                </label>
                <small className="reg-help" style={{ display: 'block', marginTop: 4 }}>{draft.photoName || 'JPG/PNG/WebP · maks 5 MB'}</small>
              </div>
            </div>
          </>
        );
      }

      case 'vehicles':
        return (
          <>
            <div className="reg-banner info">
              <Icon name="shield" size={18} />
              <div><b>Boleh lebih dari satu Ducati</b>Tambahkan hingga {MAX_VEH} motor. Setiap kendaraan memerlukan foto STNK untuk verifikasi admin.</div>
            </div>
            {draft.vehicles.map((v, i) => (
              <div key={v.id} className="reg-veh">
                <div className="reg-veh-head">
                  <span><Icon name="bike" size={16} /> Kendaraan {i + 1}</span>
                  {draft.vehicles.length > 1 && (
                    <button type="button" className="link-btn danger" onClick={() => setRmVeh(v.id)}><Icon name="trash" size={14} /> Hapus</button>
                  )}
                </div>
                <label className="field">
                  <span>Model Ducati <em className="req">*</em></span>
                  <select className={errs[`${v.id}-model`] ? 'invalid' : ''} value={v.model} onChange={(e) => setVehField(v.id, 'model', e.target.value)}>
                    <option value="">Pilih model…</option>
                    {MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <FErr msg={errs[`${v.id}-model`]} />
                </label>
                <div className="reg-row2">
                  <label className="field">
                    <span>Tahun <em className="req">*</em></span>
                    <input type="number" inputMode="numeric" min="1990" max="2027" placeholder="2023" className={errs[`${v.id}-year`] ? 'invalid' : ''} value={v.year} onChange={(e) => setVehField(v.id, 'year', e.target.value)} />
                    <FErr msg={errs[`${v.id}-year`]} />
                  </label>
                  <label className="field">
                    <span>Warna <em className="req">*</em></span>
                    <input placeholder="Merah" className={errs[`${v.id}-color`] ? 'invalid' : ''} value={v.color} onChange={(e) => setVehField(v.id, 'color', e.target.value)} />
                    <FErr msg={errs[`${v.id}-color`]} />
                  </label>
                </div>
                <label className="field">
                  <span>Nomor registrasi (plat) <em className="req">*</em></span>
                  <input className={'mono ' + (errs[`${v.id}-plate`] ? 'invalid' : '')} placeholder="B 1234 XYZ" value={v.plate} onChange={(e) => setVehField(v.id, 'plate', e.target.value)} />
                  <small className="reg-help">Tidak ditampilkan di direktori publik.</small>
                  <FErr msg={errs[`${v.id}-plate`]} />
                </label>
                <div className="reg-row2">
                  <label className="field">
                    <span>No. rangka (VIN) <em className="req">*</em></span>
                    <input className={'mono ' + (errs[`${v.id}-chassis`] ? 'invalid' : '')} placeholder="ZDM123456" value={v.chassis} onChange={(e) => setVehField(v.id, 'chassis', e.target.value)} />
                    <FErr msg={errs[`${v.id}-chassis`]} />
                  </label>
                  <label className="field">
                    <span>Nomor mesin <em className="req">*</em></span>
                    <input className={'mono ' + (errs[`${v.id}-engine`] ? 'invalid' : '')} placeholder="ZDM1000W4" value={v.engine} onChange={(e) => setVehField(v.id, 'engine', e.target.value)} />
                    <FErr msg={errs[`${v.id}-engine`]} />
                  </label>
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <span>Foto STNK <em className="req">*</em></span>
                  {stnkBusy[v.id] ? (
                    <div className="reg-stnk-wait"><span className="spin sm" style={{ borderTopColor: 'var(--red)', borderColor: '#f3c6cc' }} /> Memeriksa resolusi &amp; kejelasan foto…</div>
                  ) : v.stnk ? (
                    <div className="reg-stnk-ok">
                      <img src={v.stnk.thumb} alt="STNK" />
                      <div className="grow">
                        <Badge kind="ok">Lolos pemeriksaan</Badge>
                        <b>{v.stnk.name}</b>
                        <small>{v.stnk.w}×{v.stnk.h} px · {(v.stnk.size / 1048576).toFixed(2)} MB</small>
                        <div className="reg-stnk-acts">
                          <label className="link-btn"><Icon name="refresh" size={13} /> Ganti<input type="file" accept="image/jpeg,image/png" hidden onChange={(e) => onPickStnk(v.id, e.target.files?.[0])} /></label>
                          <button type="button" className="link-btn danger" onClick={() => setVehField(v.id, 'stnk', null)}><Icon name="trash" size={13} /> Hapus</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <label className={'reg-drop ' + (errs[`${v.id}-stnk`] ? 'invalid' : '')}>
                        <Icon name="image" size={26} />
                        <b>Unggah foto STNK</b>
                        <small>JPG/PNG · maks 5 MB · min. 800×480 px</small>
                        <input type="file" accept="image/jpeg,image/png" hidden onChange={(e) => { onPickStnk(v.id, e.target.files?.[0]); e.target.value = ''; }} />
                      </label>
                      <button type="button" className="reg-demo-pill" onClick={() => setVehField(v.id, 'stnk', makeDemoDoc(`STNK ${v.model || 'Ducati'}`, `Plat ${v.plate || 'B 1234 XYZ'}`))}>
                        Gunakan contoh foto STNK (Demo)
                      </button>
                    </>
                  )}
                  <FErr msg={errs[`${v.id}-stnk`]} />
                </div>
              </div>
            ))}
            <button type="button" className="btn ghost block" disabled={draft.vehicles.length >= MAX_VEH} onClick={() => setDraft((p) => ({ ...p, vehicles: [...p.vehicles, newVeh()] }))}>
              <Icon name="plus" size={18} /> Tambah kendaraan {draft.vehicles.length >= MAX_VEH ? '(maks 5)' : ''}
            </button>
          </>
        );

      case 'docs':
        return (
          <>
            <label className="field">
              <span>Chapter <em className="req">*</em></span>
              <select className={errs.chapter ? 'invalid' : ''} value={draft.chapter} onChange={(e) => setF('chapter', e.target.value)}>
                <option value="">Pilih chapter terdekat…</option>
                {CHAPTERS.map((c) => <option key={c} value={c}>Chapter {c}</option>)}
              </select>
              <FErr msg={errs.chapter} />
            </label>
            <label className="field">
              <span>Referensi anggota <small className="reg-opt">(opsional)</small></span>
              <input value={draft.referral} placeholder="Member ID atau nama" onChange={(e) => setF('referral', e.target.value)} />
            </label>
            <label className="field">
              <span>Alasan bergabung <small className="reg-opt">(opsional)</small></span>
              <textarea value={draft.reason} rows={3} placeholder="Ceritakan singkat minat riding Anda" onChange={(e) => setF('reason', e.target.value)} />
            </label>
            {[['docKtp', 'Foto KTP'], ['docSim', 'Foto SIM C']].map(([k, lbl]) => {
              const f = draft[k];
              const pct = docProg[k];
              return (
                <div key={k} className="field">
                  <span>{lbl} <em className="req">*</em></span>
                  {f ? (
                    <div className="reg-file-ok">
                      <span className="row-ic" style={{ background: 'var(--ok-t)', color: 'var(--ok)' }}><Icon name="check" size={18} stroke={2.6} /></span>
                      <div className="grow"><b>{f.name}</b><small>{(f.size / 1048576).toFixed(2)} MB · Terunggah</small></div>
                      <button type="button" className="link-btn danger" onClick={() => setF(k, null)}>Hapus</button>
                    </div>
                  ) : pct > 0 && pct < 100 ? (
                    <div className="reg-file-ok"><div className="grow"><b>Mengunggah… {pct}%</b><div className="quota-bar" style={{ marginTop: 6 }}><i style={{ width: pct + '%' }} /></div></div></div>
                  ) : (
                    <>
                      <label className={'reg-drop ' + (errs[k] ? 'invalid' : '')}>
                        <Icon name="upload" size={24} />
                        <b>Pilih berkas {lbl}</b>
                        <small>JPG, PNG, atau PDF · maks 5 MB</small>
                        <input type="file" accept="image/png,image/jpeg,application/pdf" hidden onChange={(e) => { onPickDoc(k, e.target.files?.[0]); e.target.value = ''; }} />
                      </label>
                      <button type="button" className="reg-demo-pill" onClick={() => setF(k, { name: k === 'docKtp' ? 'ktp-demo.jpg' : 'sim-c-demo.jpg', size: 184320 })}>
                        Gunakan contoh {lbl} (Demo)
                      </button>
                    </>
                  )}
                  <FErr msg={errs[k]} />
                </div>
              );
            })}
          </>
        );

      case 'renewInfo':
        return (
          <>
            <label className="field">
              <span>Nomor Member <em className="req">*</em></span>
              <input className={'mono ' + (errs.memberNo ? 'invalid' : '')} value={draft.memberNo} placeholder="mis. DOCI-2019-0427" onChange={(e) => setF('memberNo', e.target.value.toUpperCase())} />
              <FErr msg={errs.memberNo} />
            </label>
            <label className="field">
              <span>Nama lengkap <em className="req">*</em></span>
              <input className={errs.fullName ? 'invalid' : ''} value={draft.fullName} placeholder="Revy Pratama" onChange={(e) => setF('fullName', e.target.value)} />
              <FErr msg={errs.fullName} />
            </label>
            <label className="field">
              <span>Chapter <em className="req">*</em></span>
              <select className={errs.chapter ? 'invalid' : ''} value={draft.chapter} onChange={(e) => setF('chapter', e.target.value)}>
                <option value="">Pilih chapter…</option>
                {CHAPTERS.map((c) => <option key={c} value={c}>Chapter {c}</option>)}
              </select>
              <FErr msg={errs.chapter} />
            </label>
            <div className="field">
              <span>Paket Perpanjangan</span>
              <div className="methods" style={{ marginBottom: 0 }}>
                <button type="button" className={'method' + (draft.renewPlan === 'early' ? ' on' : '')} onClick={() => setF('renewPlan', 'early')}>
                  <span className="mi"><Icon name="calendar" size={18} /></span>
                  <span><b>Iuran 2027 · Early Bird</b><small>Berlaku 12 bulan · Hemat Rp 150.000</small></span>
                  <i className="radio" />
                </button>
                <button type="button" className={'method' + (draft.renewPlan === 'reg' ? ' on' : '')} onClick={() => setF('renewPlan', 'reg')}>
                  <span className="mi"><Icon name="receipt" size={18} /></span>
                  <span><b>Iuran Tahunan Reguler</b><small>Berlaku 12 bulan · Tarif normal Rp 900.000</small></span>
                  <i className="radio" />
                </button>
              </div>
            </div>
            <button type="button" className="reg-demo-pill" onClick={() => setDraft((p) => ({ ...p, memberNo: 'DOCI-2019-0427', fullName: 'Revy Pratama', chapter: 'Jakarta' }))}>
              Isi data demo member lama
            </button>
          </>
        );

      case 'lifetimeInfo':
        return (
          <>
            <div className="reg-banner info">
              <Icon name="flag" size={18} />
              <div><b>Syarat Lifetime Member</b>Keanggotaan aktif tanpa putus minimal 10 tahun mendapatkan bebas iuran tahunan seumur hidup.</div>
            </div>
            <label className="field">
              <span>Nomor Member <em className="req">*</em></span>
              <input className={'mono ' + (errs.memberNo ? 'invalid' : '')} value={draft.memberNo} placeholder="mis. DOCI-2015-0108" onChange={(e) => setF('memberNo', e.target.value.toUpperCase())} />
              <FErr msg={errs.memberNo} />
            </label>
            <div className="reg-row2">
              <label className="field">
                <span>Nama lengkap <em className="req">*</em></span>
                <input className={errs.fullName ? 'invalid' : ''} value={draft.fullName} placeholder="Nama sesuai KTP" onChange={(e) => setF('fullName', e.target.value)} />
                <FErr msg={errs.fullName} />
              </label>
              <label className="field">
                <span>Tahun bergabung <em className="req">*</em></span>
                <input type="number" min="2005" max="2026" className={errs.joinYear ? 'invalid' : ''} value={draft.joinYear} onChange={(e) => setF('joinYear', e.target.value)} />
                <FErr msg={errs.joinYear} />
              </label>
            </div>
            <label className="field">
              <span>Chapter <em className="req">*</em></span>
              <select className={errs.chapter ? 'invalid' : ''} value={draft.chapter} onChange={(e) => setF('chapter', e.target.value)}>
                <option value="">Pilih chapter…</option>
                {CHAPTERS.map((c) => <option key={c} value={c}>Chapter {c}</option>)}
              </select>
              <FErr msg={errs.chapter} />
            </label>
            <div className="field">
              <span>Bukti Kartu Member Lama <em className="req">*</em></span>
              {draft.lifetimeCard ? (
                <div className="reg-file-ok">
                  <span className="row-ic" style={{ background: 'var(--ok-t)', color: 'var(--ok)' }}><Icon name="check" size={18} stroke={2.6} /></span>
                  <div className="grow"><b>{draft.lifetimeCard.name}</b><small>Terunggah</small></div>
                  <button type="button" className="link-btn danger" onClick={() => setF('lifetimeCard', null)}>Hapus</button>
                </div>
              ) : (
                <>
                  <label className={'reg-drop ' + (errs.lifetimeCard ? 'invalid' : '')}>
                    <Icon name="upload" size={24} />
                    <b>Unggah kartu / sertifikat lama</b>
                    <small>JPG, PNG, atau PDF · maks 5 MB</small>
                    <input type="file" accept="image/png,image/jpeg,application/pdf" hidden onChange={(e) => { const fl = e.target.files?.[0]; if (fl) setF('lifetimeCard', { name: fl.name, size: fl.size }); }} />
                  </label>
                  <button type="button" className="reg-demo-pill" onClick={() => setF('lifetimeCard', { name: 'kartu-member-2016.jpg', size: 162000 })}>
                    Gunakan contoh bukti (Demo)
                  </button>
                </>
              )}
              <FErr msg={errs.lifetimeCard} />
            </div>
            <button type="button" className="reg-demo-pill" onClick={() => setDraft((p) => ({ ...p, memberNo: 'DOCI-2016-0118', fullName: 'Revy Pratama', joinYear: '2016', chapter: 'Jakarta' }))}>
              Isi data demo Lifetime
            </button>
          </>
        );

      case 'agree': {
        const items = [
          ['agreeArt', 'Saya telah membaca dan menyetujui AD/ART DOCI.', 'AD/ART DOCI'],
          ['agreeEtik', 'Saya menyetujui Kode Etik Anggota, termasuk aturan keselamatan berkendara.', 'Kode Etik Berkendara'],
          ['agreePriv', 'Saya menyetujui Kebijakan Privasi dan pemrosesan data pribadi sesuai UU PDP.', 'Kebijakan Privasi'],
          ['agreeTruth', 'Saya menyatakan seluruh data yang saya isi adalah benar.', null],
        ];
        return (
          <>
            <div className="reg-banner info">
              <Icon name="shield" size={18} />
              <div><b>Jejak persetujuan tercatat</b>Waktu &amp; versi dokumen disimpan untuk audit (v2024.1).</div>
            </div>
            <div className="reg-agrees">
              {items.map(([k, txt, docTitle]) => (
                <div key={k} className={'reg-agree ' + (errs[k] ? 'invalid' : '')}>
                  <label className="check">
                    <input type="checkbox" checked={!!draft.agree[k]} onChange={(e) => { setDraft((p) => ({ ...p, agree: { ...p.agree, [k]: e.target.checked } })); setErrs((x) => ({ ...x, [k]: '' })); }} />
                    <span>
                      {txt}
                      {docTitle && (
                        <> <button type="button" className="reg-doc-link" onClick={() => setDocModal({ title: docTitle })}>Baca</button></>
                      )}
                    </span>
                  </label>
                  <FErr msg={errs[k]} />
                </div>
              ))}
            </div>
          </>
        );
      }

      case 'summary': {
        const amount = feeAmount();
        return (
          <>
            <div className="reg-kv">
              <div><span>Jenis Pendaftaran</span><b>{REG_TYPES.find((r) => r.id === draft.regType)?.label}</b></div>
              {draft.regType === 'new' && <div><span>Kode Referensi</span><b className="mono">{draft.refCode}</b></div>}
              <div><span>Nomor Telepon</span><b className="mono">{draft.phone}</b></div>
              <div><span>Nama Lengkap</span><b>{draft.fullName}</b></div>
              {draft.memberNo && <div><span>Nomor Member</span><b className="mono">{draft.memberNo}</b></div>}
              {draft.city && <div><span>Kota Domisili</span><b>{draft.city}</b></div>}
              {draft.bloodType && <div><span>Golongan Darah</span><b>{draft.bloodType}</b></div>}
              {draft.emergName && <div><span>Kontak Darurat</span><b>{draft.emergName} ({draft.emergRel}) · {draft.emergPhone}</b></div>}
              {draft.regType === 'new' && (
                <div>
                  <span>Kendaraan ({draft.vehicles.length})</span>
                  <div>
                    {draft.vehicles.map((v) => (
                      <div key={v.id} className="reg-sum-veh">
                        <b>Ducati {v.model} ({v.year}, {v.color})</b>
                        <small>{v.plate} · STNK terunggah</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div><span>Chapter</span><b>Chapter {draft.chapter}</b></div>
              {draft.regType === 'new' && <div><span>Dokumen</span><b>KTP &amp; SIM C terunggah</b></div>}
            </div>

            <div className="sum" style={{ marginTop: 18 }}>
              {draft.regType === 'new' && <div><span>Biaya join (daftar + iuran 12 bln)</span><b>{idr(amount)}</b></div>}
              {draft.regType === 'renew' && <div><span>Iuran tahunan ({draft.renewPlan === 'early' ? 'Early Bird' : 'Reguler'})</span><b>{idr(amount)}</b></div>}
              {draft.regType === 'lifetime' && <div><span>Biaya pengajuan Lifetime</span><b style={{ color: 'var(--ok)' }}>Gratis</b></div>}
              <div className="tot"><span>Total</span><b>{amount === 0 ? 'Rp 0' : idr(amount)}</b></div>
            </div>
            <p className="reg-help">
              {amount > 0 ? 'Pembayaran otomatis — tidak perlu unggah bukti transfer.' : 'Pengajuan Lifetime Member tidak dikenakan biaya iuran tahunan.'}
            </p>
          </>
        );
      }

      default:
        return null;
    }
  };

  const heroTitle = stage === 'type' ? 'Daftar Member' : stage === 'pay' ? 'Pembayaran' : stage === 'done' ? 'Pendaftaran Selesai' : curStep.t;
  const heroTag = stage === 'type' ? 'Bergabung dengan DOCI' : stage === 'pay' ? 'Tagihan Pendaftaran' : stage === 'done' ? 'Selamat Bergabung' : `${REG_TYPES.find((r) => r.id === draft.regType)?.label}`;

  return (
    <div className="reg">
      <div className="scroll" ref={scrollRef}>
        <div className={'reg-hero' + (stage === 'type' ? ' tall' : '')}>
          <img src="img/hero.jpg" alt="" />
          <div className="reg-shade" />
          <div className="reg-top">
            <button className="icon-btn glass" onClick={handleBack} aria-label="Kembali"><Icon name="chevL" size={22} /></button>
            <img src="img/logo-horizontal-white.png" alt="DOC Indonesia" className="reg-logo" />
          </div>
          <div className="reg-hero-t">
            <span className="overline red">{heroTag}</span>
            <h1>{heroTitle}</h1>
          </div>
        </div>

        <div className="reg-sheet">
          {stage === 'type' && (
            <>
              <h2 className="grp" style={{ marginTop: 4 }}><span className="bar" />Pilih Jenis Pendaftaran</h2>
              <div className="reg-types">
                {REG_TYPES.map((rt) => {
                  const on = draft.regType === rt.id;
                  return (
                    <div key={rt.id} className={'reg-type' + (on ? ' on' : '')}>
                      <button type="button" className="reg-type-main" onClick={() => { setF('regType', rt.id); setStepIdx(0); setErrs({}); }}>
                        <div className="reg-type-top">
                          <i className="radio" />
                          <div className="reg-type-title">
                            <b>{rt.label}</b>
                            <small>{rt.sub}</small>
                          </div>
                        </div>
                        <div className="reg-type-foot">
                          <span className="reg-type-term">{rt.term}</span>
                          <span className={'reg-type-price' + (rt.price === 0 ? ' free' : '')}>
                            {rt.oldPrice && <s>{idr(rt.oldPrice)}</s>}
                            <b>{rt.priceLabel}</b>
                          </span>
                        </div>
                      </button>
                      <button type="button" className="reg-type-info" onClick={() => setTypeInfo(rt)} aria-label={`Info detail ${rt.label}`}>
                        <Icon name="info" size={14} stroke={2.2} /> Detail
                      </button>
                    </div>
                  );
                })}
              </div>
              <button type="button" className="btn block" onClick={() => { setStepIdx(0); setStage('form'); }}>
                Lanjut · {(REG_TYPES.find((r) => r.id === draft.regType) || REG_TYPES[0]).priceLabel}
              </button>
              <p className="hint center" style={{ marginTop: 16 }}>Sudah punya akun member? <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>Masuk</a></p>
            </>
          )}

          {stage === 'form' && (
            <>
              <div className="reg-prog">
                <div className="reg-prog-top">
                  <span><b>{stepIdx + 1} dari {steps.length}</b> — {curStep.short}</span>
                  <small>{savedAt}</small>
                </div>
                <div className="reg-bar"><i style={{ width: ((stepIdx + 1) / steps.length) * 100 + '%' }} /></div>
                <div className="reg-dots">
                  {steps.map((st, idx) => (
                    <span key={st.key} className={'reg-dot ' + (idx < stepIdx ? 'done' : idx === stepIdx ? 'on' : '')}>
                      {idx < stepIdx ? <Icon name="check" size={12} stroke={3} /> : idx + 1}
                    </span>
                  ))}
                </div>
              </div>

              <div className="reg-card-head">
                <h2>{curStep.t}</h2>
                <p className="muted-t">{curStep.s}</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); validateAndNext(); }} noValidate>
                {renderStepBody()}
                <div className="safe-gap" style={{ height: 92 }} />
              </form>
            </>
          )}

          {stage === 'pay' && invoice && (
            <>
              <div className="reg-inv">
                <div className="reg-inv-top">
                  <div>
                    <small className="muted-t">No. Invoice</small>
                    <b className="mono">{invoice.id}</b>
                  </div>
                  <Badge kind="warn">Menunggu</Badge>
                </div>
                <div className="reg-inv-amt">
                  <small className="muted-t">Total pembayaran otomatis</small>
                  <b>{idr(invoice.amount)}</b>
                </div>
              </div>

              <h4 className="mini" style={{ marginTop: 18 }}>Metode pembayaran</h4>
              <div className="methods">
                {METHODS.map((m) => (
                  <button key={m.id} type="button" className={'method' + (method === m.id ? ' on' : '')} onClick={() => setMethod(m.id)}>
                    <span className="mi"><Icon name={m.i} size={20} /></span>
                    <span><b>{m.n}</b><small>{m.s}</small></span>
                    <i className="radio" />
                  </button>
                ))}
              </div>

              <div className="reg-pay-box">
                {method === 'qris' && (
                  <>
                    <div className="reg-qr">{qrPay && <img src={qrPay} alt="QRIS Pembayaran" />}</div>
                    <b>Scan QRIS dengan aplikasi m-banking / e-wallet</b>
                    <small className="muted-t">Status pembayaran terverifikasi otomatis setelah transaksi berhasil.</small>
                  </>
                )}
                {method === 'va' && (
                  <>
                    <small className="muted-t">Nomor Virtual Account (BCA / Mandiri / BNI / BRI)</small>
                    <button type="button" className="reg-va" onClick={() => { navigator.clipboard?.writeText('8808081234567890'); showToast('Nomor VA disalin'); }}>
                      <b className="mono">8808 0812 3456 7890</b>
                      <Icon name="copy" size={16} />
                    </button>
                    <small className="muted-t">Transfer sesuai nominal total {idr(invoice.amount)} sebelum 24 jam.</small>
                  </>
                )}
                {method === 'ewallet' && (
                  <>
                    <Icon name="phone" size={28} style={{ color: 'var(--red)' }} />
                    <b>Pembayaran Instan E-Wallet</b>
                    <small className="muted-t">Konfirmasi pembayaran untuk menyelesaikan transaksi melalui GoPay, OVO, DANA, atau ShopeePay.</small>
                  </>
                )}
              </div>

              <div className="safe-gap" style={{ height: 92 }} />
            </>
          )}

          {stage === 'done' && invoice && (
            <div className="reg-done">
              <div className="reg-done-ic"><Icon name="check" size={32} stroke={2.8} /></div>
              <Badge kind="ok">{invoice.amount === 0 ? 'Pengajuan Diterima' : 'Pembayaran Lunas'}</Badge>
              <h2>{draft.regType === 'new' ? 'Pendaftaran Berhasil!' : draft.regType === 'renew' ? 'Perpanjangan Berhasil!' : 'Pengajuan Lifetime Terkirim!'}</h2>
              <p className="muted-t">
                {draft.regType === 'new'
                  ? 'Akun Anda aktif sementara. Verifikasi final STNK & dokumen diproses admin maks 1×24 jam.'
                  : 'Data keanggotaan Anda telah diperbarui di sistem DOC Indonesia.'}
              </p>

              <div className="reg-kv" style={{ marginTop: 18, textAlign: 'left', width: '100%' }}>
                <div><span>No. Registrasi</span><b className="mono">{invoice.regNo}</b></div>
                <div><span>No. Invoice</span><b className="mono">{invoice.id}</b></div>
                <div><span>Nama</span><b>{draft.fullName || 'Revy Pratama'}</b></div>
                <div><span>Chapter</span><b>Chapter {draft.chapter || 'Jakarta'}</b></div>
                {draft.regType === 'new' && draft.vehicles[0]?.model && (
                  <div><span>Kendaraan Utama</span><b>Ducati {draft.vehicles[0].model} ({draft.vehicles[0].plate})</b></div>
                )}
                <div><span>Pembayaran</span><b>{invoice.amount === 0 ? 'Gratis (Lifetime)' : `${idr(invoice.amount)} · ${invoice.paidWith || 'QRIS'}`}</b></div>
              </div>

              <button type="button" className="btn block" style={{ marginTop: 22 }} onClick={finishAndEnter}>Masuk ke Aplikasi</button>
              <button type="button" className="btn ghost block" style={{ marginTop: 10 }} onClick={resetAndExit}>Kembali ke Halaman Masuk</button>
            </div>
          )}
        </div>
      </div>

      {stage === 'form' && (
        <div className="reg-foot">
          {stepIdx > 0 ? (
            <button type="button" className="btn ghost" onClick={handleBack}><Icon name="chevL" size={18} /> Kembali</button>
          ) : (
            <button type="button" className="btn ghost" onClick={() => setStage('type')}>Jenis</button>
          )}
          <button type="button" className="btn grow" onClick={validateAndNext}>
            {curStep.key === 'summary' ? (feeAmount() === 0 ? 'Ajukan Lifetime Member' : `Bayar ${idr(feeAmount())}`) : 'Lanjut'}
          </button>
        </div>
      )}

      {stage === 'pay' && (
        <div className="reg-foot">
          <button type="button" className="btn ghost" disabled={payBusy} onClick={() => setStage('form')}><Icon name="chevL" size={18} /> Kembali</button>
          <button type="button" className="btn grow" disabled={payBusy} onClick={confirmPayment}>
            {payBusy ? <span className="spin" /> : 'Konfirmasi Pembayaran'}
          </button>
        </div>
      )}

      <Sheet open={!!rmVeh} onClose={() => setRmVeh(null)} title="Hapus kendaraan?">
        <div className="sheet-pad">
          <p className="body">Data dan foto STNK kendaraan ini akan dihapus dari formulir pendaftaran.</p>
          <div className="btn-row">
            <button className="btn ghost" onClick={() => setRmVeh(null)}>Batal</button>
            <button className="btn danger" onClick={() => { setDraft((p) => ({ ...p, vehicles: p.vehicles.filter((v) => v.id !== rmVeh) })); setRmVeh(null); showToast('Kendaraan dihapus'); }}>Ya, hapus</button>
          </div>
        </div>
      </Sheet>

      <Sheet open={!!docModal} onClose={() => setDocModal(null)} title={docModal?.title || ''}>
        <div className="sheet-pad">
          <p className="body">
            {docModal?.title === 'AD/ART DOCI' && 'Anggaran Dasar & Anggaran Rumah Tangga mengatur keanggotaan, kewajiban iuran tahunan, struktur chapter daerah, serta tata kelola resmi Ducati Owners Club Indonesia.'}
            {docModal?.title === 'Kode Etik Berkendara' && 'Setiap member wajib mengenakan perlengkapan safety riding lengkap, mematuhi rambu lalu lintas, menjaga etika konvoi bersama road captain, dan menjunjung solidaritas sesama pengguna jalan.'}
            {docModal?.title === 'Kebijakan Privasi' && 'Data identitas pribadi (KTP, SIM C, STNK, kontak darurat) hanya digunakan untuk verifikasi keanggotaan, keselamatan touring, serta layanan administrasi DOCI sesuai UU Perlindungan Data Pribadi.'}
          </p>
          <button className="btn block" style={{ marginTop: 18 }} onClick={() => setDocModal(null)}>Mengerti</button>
        </div>
      </Sheet>

      <Sheet open={!!typeInfo} onClose={() => setTypeInfo(null)} title={typeInfo?.label || ''}>
        {typeInfo && (
          <div className="sheet-pad">
            <div className="reg-info-hero">
              <div className={'reg-info-price' + (typeInfo.price === 0 ? ' free' : '')}>
                <div>
                  {typeInfo.oldPrice && <s>{idr(typeInfo.oldPrice)}</s>}
                  <b>{typeInfo.priceLabel}</b>
                </div>
                {typeInfo.badge && <Badge kind={typeInfo.price === 0 ? 'ok' : 'red'}>{typeInfo.badge}</Badge>}
              </div>
              <small className="reg-help">{typeInfo.term} · {typeInfo.meta}</small>
            </div>
            <p className="body">{typeInfo.summary}</p>
            <h4 className="reg-info-h">Yang Anda Dapatkan</h4>
            <ul className="checks">
              {typeInfo.benefits.map((b) => <li key={b}><Icon name="check" size={16} stroke={3} />{b}</li>)}
            </ul>
            <h4 className="reg-info-h">Syarat yang Perlu Disiapkan</h4>
            <ul className="checks reqs">
              {typeInfo.reqs.map((r) => <li key={r}><Icon name="doc" size={16} />{r}</li>)}
            </ul>
            <button type="button" className="btn block" style={{ marginTop: 20 }} onClick={() => { setF('regType', typeInfo.id); setStepIdx(0); setErrs({}); setTypeInfo(null); }}>
              Pilih {typeInfo.label}
            </button>
          </div>
        )}
      </Sheet>
    </div>
  );
}
