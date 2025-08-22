import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function FilterSelect({
  value,
  onChange,
  options,
  placeholder = 'Выберите категорию',
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);

  const wrapRef = useRef(null);
  const btnRef  = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!open) return;
      const t = e.target;
      if (wrapRef.current?.contains(t)) return;
      if (menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [open]);

  const measure = () => {
    if (!btnRef.current) return null;
    const r = btnRef.current.getBoundingClientRect();
    return { top: r.bottom + 6, left: r.left, width: r.width };
  };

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

  const toggle = () => {
    if (!open) {
      const m = measure();
      if (m) setPos(m);
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    if (e.key === 'Escape') setOpen(false);
  };

  const text = options.find(o => o.value === value)?.label ?? placeholder;

  return (
    <div className={`select-filter ${className}`} ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className="dd__btn select-filter__btn"
        onClick={toggle}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {text}
        <span className="dd__arrow">
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M4.31881 5.54208L0.395266 1.61853C-0.0472314 1.17604 0.266164 0.419434 0.89195 0.419434H8.73904C9.36482 0.419434 9.67822 1.17603 9.23572 1.61853L5.31218 5.54208C5.03787 5.81639 4.59312 5.81639 4.31881 5.54208Z" fill="#25262D"/>
          </svg>
        </span>
      </button>

      {open && createPortal(
        <div
          ref={menuRef}
          className="dd__menu dd__menu--portal select-filter__menu"
          style={{
            top:  (pos?.top  ?? -9999),
            left: (pos?.left ?? -9999),
            minWidth: pos?.width
          }}
          role="listbox"
        >
          {options.map((o, i) => {
            const active = o.value === value;
            return (
              <div key={`${o.value}-${i}`}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`dd__item ${active ? 'is-active' : ''}`}
                  onClick={() => { onChange(o.value); setOpen(false); }}
                >
                  {o.label}
                </button>
                {i < options.length - 1 && <div className="dd__divider" />}
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </div>
  );
}
