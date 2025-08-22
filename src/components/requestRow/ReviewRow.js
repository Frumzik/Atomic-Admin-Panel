import shitIcon from '../../assets/icons/shit.png';
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

import './RequestRow.css';
import './StatusDropdown.css';

const LABELS = {
  moderation: 'На модерации',
  live: 'На сайте',
  archive: 'Архив',
};

const OPTIONS_BY_TAB = {
  moderation: ['live', 'archive'],
  live:       ['archive'],
  archive:    ['live'],
};

export default function ReviewRow({ item, onDelete, onChangeStatus, activeTab }) {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0, width: 0 });

  const wrapperRef = useRef(null);  // обёртка дропдауна
  const btnRef = useRef(null);      // кнопка, от которой считаем позицию
  const menuRef = useRef(null);     // сам портальный блок меню

  // закрытие по клику вне (важно: 'click', а не 'mousedown')
  useEffect(() => {
    const onDocClick = (e) => {
      if (!open) return;
      const t = e.target;
      if (wrapperRef.current?.contains(t)) return;
      if (menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [open]);

  // позиция меню
  const recalcPosition = () => {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    setMenuPos({ top: r.bottom + 4, left: r.left, width: r.width });
  };

  useEffect(() => {
    if (!open) return;
    recalcPosition();
    const onScroll = () => recalcPosition();
    const onResize = () => recalcPosition();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const options = OPTIONS_BY_TAB[activeTab] || [];

  return (
    <tr className="req-row">
      <td className="mono">{item.name}</td>
      <td>{item.company}</td>
      <td>{item.mark}</td>
      <td className="col--grow">{item.review}</td>

      {/* СТАТУС — помечаем колонку классом для выравнивания/ширины */}
      <td className="col--status">
        <div className="dd" ref={wrapperRef}>
          <button
            ref={btnRef}
            type="button"
            className="dd__btn"
            onClick={() => setOpen(v => !v)}
            aria-haspopup="menu"
            aria-expanded={open}
          >
            {LABELS[activeTab]}
            <span className="dd__arrow">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M4.31881 5.54208L0.395266 1.61853C-0.0472314 1.17604 0.266164 0.419434 0.89195 0.419434H8.73904C9.36482 0.419434 9.67822 1.17603 9.23572 1.61853L5.31218 5.54208C5.03787 5.81639 4.59312 5.81639 4.31881 5.54208Z" fill="#25262D"/>
              </svg>
            </span>
          </button>

          {open && createPortal(
            <div
              ref={menuRef}
              className="dd__menu dd__menu--portal"
              style={{ top: menuPos.top, left: menuPos.left, minWidth: menuPos.width }}
              role="menu"
            >
              {options.map((k, i) => (
                <div key={k}>
                  <button
                    type="button"
                    className="dd__item"
                    role="menuitem"
                    onClick={() => {
                      onChangeStatus(item.id, k);
                      setOpen(false);
                    }}
                  >
                    {LABELS[k]}
                  </button>
                  {i < options.length - 1 && <div className="dd__divider" />}
                </div>
              ))}
            </div>,
            document.body
          )}
        </div>
      </td>

      {/* УДАЛЕНИЕ — тоже помечаем классом */}
      <td className="col--delete t-right">
        <button className="shit-icon" onClick={() => onDelete(item.id)} title="Удалить" type="button">
          <img src={shitIcon} alt="delete" />
        </button>
      </td>
    </tr>
  );
}
