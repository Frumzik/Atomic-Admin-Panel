import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function YesNoStatus({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const [active, setActive] = useState(0);

  const btnRef = useRef(null);
  const wrapRef = useRef(null);
  const menuRef = useRef(null);

  const OPTIONS = useMemo(() => [
    { value: true, label: 'Да' },
    { value: false, label: 'Нет' },
  ], []);
  const currentIndex = useMemo(
    () => Math.max(0, OPTIONS.findIndex(o => o.value === value)),
    [OPTIONS, value]
  );
  const currentLabel = OPTIONS[currentIndex]?.label ?? '';

  const measure = () => {
    if (!btnRef.current) return null;
    const r = btnRef.current.getBoundingClientRect();
    return { top: r.bottom + 6, left: r.left, width: r.width };
  };

  useEffect(() => {
    if (!open) return;
    setActive(currentIndex);
  }, [open, currentIndex]);

  useEffect(() => {
    const onDocPointer = (e) => {
      if (!open) return;
      const t = e.target;
      if (wrapRef.current?.contains(t)) return;
      if (menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onDocPointer, true);
    return () => document.removeEventListener('pointerdown', onDocPointer, true);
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

  useEffect(() => {
    if (!open) return;
    menuRef.current?.focus();
  }, [open]);

  const openMenu = () => {
    const m = measure();
    if (m) setPos(m);
    setOpen(true);
  };

  const onButtonKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); openMenu();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault(); openMenu(); setActive(OPTIONS.length - 1);
    }
  };

  const onListboxKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => (i + 1) % OPTIONS.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i - 1 + OPTIONS.length) % OPTIONS.length); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(OPTIONS.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); const opt = OPTIONS[active]; onChange?.(opt.value); setOpen(false); btnRef.current?.focus();
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false); btnRef.current?.focus();
    }
  };

  return (
    <div className="dd" ref={wrapRef} onMouseDown={(e) => e.stopPropagation()}>
      <button
        ref={btnRef}
        type="button"
        className="dd__btn"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {currentLabel}
        <span className="dd__arrow" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M4.31881 5.54208L0.395266 1.61853C-0.0472314 1.17604 0.266164 0.419434 0.89195 0.419434H8.73904C9.36482 0.419434 9.67822 1.17603 9.23572 1.61853L5.31218 5.54208C5.03787 5.81639 4.59312 5.81639 4.31881 5.54208Z" fill="#25262D"/>
          </svg>
        </span>
      </button>

      {open && createPortal(
        <div
          ref={menuRef}
          className="dd__menu dd__menu--portal"
          style={{ top: (pos?.top ?? -9999), left: (pos?.left ?? -9999), minWidth: pos?.width }}
          role="listbox"
          tabIndex={-1}
          onKeyDown={onListboxKeyDown}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {OPTIONS.map((opt, i) => (
            <div key={String(opt.value)}>
              <button
                type="button"
                className={`dd__item ${opt.value === value ? 'is-active' : ''}`}
                role="option"
                aria-selected={opt.value === value}
                onMouseEnter={() => setActive(i)}
                onClick={() => { onChange?.(opt.value); setOpen(false); btnRef.current?.focus(); }}
              >
                {opt.label}
              </button>
              {i === 0 && <div className="dd__divider" />}
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}
