import { useRef, useState } from "react";
import ImageIcon from "../../assets/icons/broken-image.png";

export default function MockupsUploader({ title, note }) {
  const [mockups, setMockups] = useState([null]);
  const inputRefs = useRef([]);

  const normalize = (arr) => {
    const filled = arr.filter((x) => x !== null);
    return [...filled, null];
  };

  const handleFileChange = (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const next = [...mockups];
      next[index] = {
        file,
        type: file.type.startsWith("video") ? "video" : "image",
        src: reader.result,
      };
      setMockups(normalize(next));
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    inputRefs.current[index]?.click();
  };

  const handleDelete = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    const next = mockups.filter((_, i) => i !== index);
    setMockups(normalize(next));
  };

  return (
    <div className="form-mockups-container">
      <div className="form-mockups">
        {title && <label>{title}</label>}
        {note && <small>{note}</small>}
      </div>

      <div className="mockup-list">
        {mockups.map((mockup, index) => (
          <label key={index} className="mockup-item">
            <input
              ref={(el) => (inputRefs.current[index] = el)}
              type="file"
              accept="image/*,video/*"
              style={{ display: "none" }}
              onChange={(e) => handleFileChange(e, index)}
            />

            {mockup ? (
              mockup.type === "video" ? (
                <video
                  src={mockup.src}
                  controls
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <img
                  src={mockup.src}
                  alt="mockup"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              )
            ) : (
              <img src={ImageIcon} alt="placeholder" />
            )}

            {mockup && (
              <div className="mockup-actions">
                <button
                  type="button"
                  className="mockup-action mockup-action--edit"
                  onClick={(e) => handleEdit(e, index)}
                >
                  Изменить
                </button>
                <button
                  type="button"
                  className="mockup-action mockup-action--delete"
                  onClick={(e) => handleDelete(e, index)}
                >
                  Удалить
                </button>
              </div>
            )}
          </label>
        ))}
      </div>
    </div>
  );
}
