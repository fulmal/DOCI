import { useId } from 'react';
import {
  House, CalendarDays, Users, User, Bell, KeyRound, MonitorSmartphone, Info, FileText, CircleHelp, Headset, LogOut,
  ChevronRight, ChevronLeft, ChevronDown, QrCode, MapPin, Clock, Search, ImagePlus, Image, Play, X, Check, Share2, Copy,
  ShieldCheck, Wallet, Ticket, Plus, Eye, EyeOff, Smartphone, Lock, Mail, MessageCircle, Globe, Flag, Trash2, Download, Banknote,
  IdCard, Receipt, Shirt, Wind, HardHat, Sticker, Coffee, ShoppingBag, Backpack, Gift, Minus, UserPlus, Camera, AlertCircle, Bike, RefreshCw, Languages, Moon,
} from 'lucide-react';

// Ikon filled untuk baris pintasan Beranda (berbasis proporsi Lucide 24×24)
const FILLED = {
  idcardFill: (id) => (
    <>
      <mask id={id}>
        <rect x="2" y="4.5" width="20" height="15" rx="2.5" fill="#fff" />
        <circle cx="8.8" cy="10.2" r="2.1" fill="#000" />
        <path d="M5.2 17a3.6 3.6 0 0 1 7.2 0Z" fill="#000" />
        <path d="M14.5 10h4M14.5 14h4" stroke="#000" strokeWidth="1.9" strokeLinecap="round" />
      </mask>
      <rect x="2" y="4.5" width="20" height="15" rx="2.5" mask={`url(#${id})`} />
    </>
  ),
  calendarFill: (id) => (
    <>
      <mask id={id}>
        <rect x="3" y="4.2" width="18" height="17" rx="2.5" fill="#fff" />
        <path d="M3 9.5h18" stroke="#000" strokeWidth="1.7" />
        {[8, 12, 16].map((cx) => [13.2, 16.8].map((cy) => <circle key={cx + '-' + cy} cx={cx} cy={cy} r="1.15" fill="#000" />))}
      </mask>
      <path d="M8 2.2v3.2M16 2.2v3.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="3" y="4.2" width="18" height="17" rx="2.5" mask={`url(#${id})`} />
    </>
  ),
  bagFill: (id) => (
    <>
      <mask id={id}>
        <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" fill="#fff" />
        <path d="M3 6.2h18" stroke="#000" strokeWidth="1.6" />
        <path d="M15.8 10.2a3.8 3.8 0 0 1-7.6 0" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      </mask>
      <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" mask={`url(#${id})`} />
    </>
  ),
  userPlusFill: () => (
    <>
      <circle cx="9" cy="7.5" r="4" />
      <path d="M2 20.4c0-3.4 3.1-5.9 7-5.9s7 2.5 7 5.9a.9.9 0 0 1-.9.9H2.9a.9.9 0 0 1-.9-.9Z" />
      <path d="M19.2 8v5.6M22 10.8h-5.6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </>
  ),
  receiptFill: (id) => (
    <>
      <mask id={id}>
        <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" fill="#fff" />
        <path d="M12 17V7M15.2 8.8h-4.6a1.9 1.9 0 0 0 0 3.8h2.8a1.9 1.9 0 0 1 0 3.8H8.8" fill="none" stroke="#000" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </mask>
      <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" mask={`url(#${id})`} />
    </>
  ),
};

// Semua ikon memakai Lucide (https://lucide.dev/icons)
const MAP = {
  home: House, calendar: CalendarDays, users: Users, user: User, bell: Bell, key: KeyRound, devices: MonitorSmartphone,
  info: Info, doc: FileText, help: CircleHelp, headset: Headset, logout: LogOut, chevR: ChevronRight, chevL: ChevronLeft,
  chevD: ChevronDown, qr: QrCode, pin: MapPin, clock: Clock, search: Search, upload: ImagePlus, image: Image, play: Play,
  close: X, check: Check, share: Share2, copy: Copy, shield: ShieldCheck, wallet: Wallet, ticket: Ticket, plus: Plus,
  eye: Eye, eyeOff: EyeOff, phone: Smartphone, lock: Lock, mail: Mail, whatsapp: MessageCircle, global: Globe, flag: Flag,
  trash: Trash2, download: Download, money: Banknote,
  idcard: IdCard, receipt: Receipt, shirt: Shirt, jacket: Wind, cap: HardHat, sticker: Sticker, mug: Coffee, bag: ShoppingBag,
  pack: Backpack, gift: Gift, minus: Minus, userPlus: UserPlus, camera: Camera, alert: AlertCircle, bike: Bike, refresh: RefreshCw, lang: Languages, moon: Moon,
};

export function Icon({ name, size = 22, stroke = 1.8, className = '', style }) {
  const id = useId();
  if (FILLED[name]) {
    return <svg className={'ic ' + className} style={style} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{FILLED[name](id)}</svg>;
  }
  const C = MAP[name];
  return <C className={'ic ' + className} style={style} size={size} strokeWidth={stroke} fill={name === 'play' ? 'currentColor' : 'none'} aria-hidden="true" />;
}

export const Logo = ({ h = 26 }) => <img src="img/logo-horizontal-white.png" alt="DOC Indonesia" style={{ height: h, width: 'auto', display: 'block' }} />;
