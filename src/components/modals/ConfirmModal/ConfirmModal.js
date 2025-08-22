import React from 'react';
import Modal from '../Modal/Modal';

const ConfirmModal = ({ text = 'Удалить?', onOk, onClose }) => {
  return (
    <Modal title="Удалить?" onClose={onClose}>
      <div className="confirm-row">
        <button className="btn btn--primary" onClick={onOk}>Да</button>
        <button className="btn btn--ghost" onClick={onClose}>Нет</button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
