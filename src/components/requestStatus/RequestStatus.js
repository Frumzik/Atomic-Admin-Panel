import { useEffect, useMemo, useRef, useState, useId } from 'react';
import { createPortal } from 'react-dom';
import './RequestStatus.css';

const STATUSES = { 'Новая': '#ff4d4f', 'Связь': '#30d158' };
const ORDER = Object.keys(STATUSES);

export default function RequestStatus({ value = 'Новая', onChange }) {
  const [status, setStatus] = useState(value);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const [active, setActive] = useState(() => Math.max(0, ORDER.indexOf(value)));
  const btnRef = useRef(null);
  const wrapRef = useRef(null);
  const menuRef = useRef(null);
  const listboxId = useId();

  useEffect(() => setStatus(value), [value]);
  useEffect(() => setActive(Math.max(0, ORDER.indexOf(status))), [status]);

  const options = useMemo(() => ORDER.map(k => ({ label: k, color: STATUSES[k] })), []);

  const measure = () => {
    if (!btnRef.current) return null;
    const r = btnRef.current.getBoundingClientRect();
    return { top: r.bottom + 6, left: r.left, width: r.width };
  };

  useEffect(() => {
    const onDocDown = (e) => {
      if (!open) return;
      const t = e.target;
      if (wrapRef.current?.contains(t)) return;
      if (menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onDocDown, true);
    return () => document.removeEventListener('pointerdown', onDocDown, true);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const m = measure();
    if (m) setPos(m);
    const onScrollOrResize = () => {
      const m2 = measure();
      if (m2) setPos(m2);
    };
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [open]);

  const select = (label) => {
    setStatus(label);
    onChange?.(label);
    setOpen(false);
    btnRef.current?.focus();
  };

  return (
    <div className="status-dd" ref={wrapRef} onPointerDownCapture={(e) => e.stopPropagation()}>
      <button
        ref={btnRef}
        type="button"
        className="status__btn"
        onClick={() => (open ? setOpen(false) : (setPos(measure()), setOpen(true)))}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
      >
        <span className="status__dot" style={{ background: STATUSES[status] }} />
        <span>{status}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path d="M4.31881 5.54208L0.395266 1.61853C-0.0472314 1.17604 0.266164 0.419434 0.89195 0.419434H8.73904C9.36482 0.419434 9.67822 1.17603 9.23572 1.61853L5.31218 5.54208C5.03787 5.81639 4.59312 5.81639 4.31881 5.54208Z" fill="#25262D"/>
        </svg>
      </button>

      {open && createPortal(
        <div
          ref={menuRef}
          id={listboxId}
          className="dd__menu"
          style={{ top: pos?.top ?? -9999, left: pos?.left ?? -9999, minWidth: pos?.width }}
          role="listbox"
          tabIndex={-1}
          onPointerDownCapture={(e) => e.stopPropagation()}
        >
          {options.map((opt, i) => (
            <button
              key={opt.label}
              type="button"
              className={`dd__item ${opt.label === status ? 'is-active' : ''}`}
              role="option"
              aria-selected={opt.label === status}
              onMouseEnter={() => setActive(i)}
              onClick={() => select(opt.label)}
            >
              <span>{opt.label}</span>
            </button>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}
