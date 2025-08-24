import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './UnsavedChangesModal.css';
import closeIcon from '../../../assets/icons/cancel.svg';

const UnsavedChangesModal = ({ onConfirm, onCancel }) => {
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && onCancel();
    document.addEventListener('keydown', onEsc);

    // Фикс блокировки прокрутки фона
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onEsc);
      document.body.style.overflow = prev;
    };
  }, [onCancel]);

  return createPortal(
    <div className="ucm-backdrop" onClick={onCancel}>
      <div
        className="ucm-dialog"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onCancel}><img src={closeIcon} alt="close" /></button>

        <h3 className="ucm-title">Вы точно хотите покинуть страницу?</h3>
        <p className="ucm-subtitle">Изменения не будут сохранены</p>

        <div className="ucm-actions">
          <button
            type="button"
            autoFocus
            className="ucm-btn ucm-btn--primary"
            onClick={onConfirm}
          >
            Да
          </button>
          <button
            type="button"
            className="ucm-btn ucm-btn--ghost"
            onClick={onCancel}
          >
            Нет
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default UnsavedChangesModal;
