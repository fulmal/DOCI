import { createContext, useContext, useEffect, useState } from 'react';
import { Icon } from './icons';

export const NavCtx = createContext(null);
export const useNav = () => useContext(NavCtx);

/* Header clean mode terang */
export function Header({ title, back, onBack, right, tabs, tab, onTab, children, tall }) {
  return (
    <header className={'hdr' + (tall ? ' hdr-tall' : '')}>
      <div className="hdr-row">
        {back && (
          <button className="icon-btn ghost" onClick={onBack} aria-label="Kembali"><Icon name="chevL" size={22} /></button>
        )}
        <h1 className="hdr-title">{title}</h1>
        <div className="grow" />
        {right}
      </div>
      {children}
      {tabs && (
        <nav className="subtabs" role="tablist">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => onTab(t)}>{t}</button>
          ))}
        </nav>
      )}
      <div className="hdr-line" />
    </header>
  );
}

export function Chips({ items, value, onChange }) {
  return (
    <div className="chips" role="tablist">
      {items.map((c) => (
        <button key={c} className={'chip' + (value === c ? ' on' : '')} onClick={() => onChange(c)}>{c}</button>
      ))}
    </div>
  );
}

export const Badge = ({ kind = 'neutral', children }) => <span className={'badge b-' + kind}><i />{children}</span>;

export const SectionTitle = ({ children, action, onAction }) => (
  <div className="sec-title">
    <h2><span className="bar" />{children}</h2>
    {action && <button className="link-btn" onClick={onAction}>{action}<Icon name="chevR" size={14} stroke={2.4} /></button>}
  </div>
);

export function Sheet({ open, onClose, title, children, tall }) {
  const [mounted, setMounted] = useState(open);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (open) { setMounted(true); requestAnimationFrame(() => requestAnimationFrame(() => setShow(true))); }
    else { setShow(false); const t = setTimeout(() => setMounted(false), 260); return () => clearTimeout(t); }
  }, [open]);
  if (!mounted) return null;
  return (
    <div className={'sheet-wrap' + (show ? ' show' : '')}>
      <div className="scrim" onClick={onClose} />
      <div className={'sheet' + (tall ? ' tall' : '')} role="dialog" aria-modal="true" aria-label={title}>
        <div className="grabber" />
        {title && (
          <div className="sheet-head">
            <h3>{title}</h3>
            <button className="icon-btn soft" onClick={onClose} aria-label="Tutup"><Icon name="close" size={18} /></button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={'toast t-' + toast.type} key={toast.k} role="status">
      <Icon name={toast.type === 'ok' ? 'check' : 'info'} size={18} stroke={2.4} />
      <span>{toast.msg}</span>
    </div>
  );
}

export const Avatar = ({ name, size = 44, dark }) => {
  const ini = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.36, background: dark ? '#26272c' : `hsl(${h} 18% 92%)`, color: dark ? '#fff' : `hsl(${h} 35% 30%)` }}>{ini}</div>
  );
};

export const Row = ({ icon, label, danger, onClick, sub, right }) => (
  <button className={'row' + (danger ? ' danger' : '')} onClick={onClick}>
    <span className="row-ic"><Icon name={icon} size={20} /></span>
    <span className="row-t"><b>{label}</b>{sub && <small>{sub}</small>}</span>
    {right ?? (!danger && <Icon name="chevR" size={18} className="muted" />)}
  </button>
);
