import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import './Editor.css';

export default function Editor() {
  const { quillRef } = useQuill({
    modules: {
      toolbar: [
        ["bold", "italic", "link", "code-block"],
        [{ header: 1 }, { header: 2 }],
        [{ list: "ordered" }, { list: "bullet" }, { align: [] }],
        [{ indent: "-1" }, { indent: "+1" }],
        [{ color: [] }, { background: [] }],
      ],
    },
    placeholder: "Впишите",
    theme: "snow",
  });

  return (
    <div className="editor">
      <div ref={quillRef} />
    </div>
  );
}
