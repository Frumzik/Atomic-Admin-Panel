import { useRef, useState } from 'react';
import Modal from '../Modal/Modal';
import UploadIcon from '../../../assets/icons/upload.png';

const AddEditModal = ({ mode = 'add', initial = {}, onSave, onClose, withIcon = true }) => {
  const [name, setName] = useState(initial.name || '');
  const [preview, setPreview] = useState(initial.icon || '');
  const fileRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    onSave({
      name: name.trim(),
      icon: withIcon ? preview : undefined, // только если разрешена иконка
    });
  };

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(f);
  };

  return (
    <Modal
      title={mode === 'add' ? 'Добавить' : 'Редактировать'}
      onClose={onClose}
    >
      <form
        onSubmit={submit}
        className={`form-grid-modal ${withIcon ? 'with-icon' : ''}`}
      >
        {withIcon && (
          <label className="icon-upload" title="Загрузить иконку">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={onFile}
              hidden
            />
            {preview ? (
              <img src={preview} alt="icon" />
            ) : (
              <span>
                <img src={UploadIcon} alt="" />
              </span>
            )}
          </label>
        )}

        <input
          type="text"
          placeholder="Название"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="text-input"
          required
        />

        <div className="buttons">
          <button type="submit" className="btn btn--primary">
            Сохранить
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddEditModal;
