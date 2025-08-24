import { useState, useMemo, useEffect, useRef } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { useUnsavedChangesGuard } from "../../hooks/useUnsavedChangesGuard";
import './CreateArticles.css';
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar2/TopBar2';
import TextEditor from '../../components/TextEditor/Editor';
import MockupsUploader from '../../components/AddMockapps/AddMockapps';
import UnsavedChangesModal from '../../components/modals/UnsavedChangesModal/UnsavedChangesModal';

export default function CreateArticles() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const state = location.state || {};
  const seed = state.item || {};
  const isEdit = !!id;

  const [title, setTitle] = useState(seed.title || '');
  const [summary, setSummary] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState(seed.category || '');
  const [blocks, setBlocks] = useState([]);

  useEffect(() => {
    if (seed?.id && !id) navigate(`/articles/${seed.id}/edit`, { replace: true });
  }, [seed, id, navigate]);

  const initialRef = useRef({
    title: seed.title || '',
    summary: '',
    date: '',
    category: seed.category || '',
    blocks: [],
  });

  useEffect(() => {
    if (!isEdit) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/articles/${id}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!alive) return;

        setTitle(data.title || '');
        setSummary(data.summary || '');
        setDate(data.date || '');
        setCategory(data.category || '');
        setBlocks(Array.isArray(data.blocks) ? data.blocks : []);

        initialRef.current = {
          title: data.title || '',
          summary: data.summary || '',
          date: data.date || '',
          category: data.category || '',
          blocks: Array.isArray(data.blocks) ? data.blocks : [],
        };
      } catch {}
    })();
    return () => { alive = false };
  }, [isEdit, id]);

  const isDirty =
    title.trim() !== initialRef.current.title.trim() ||
    summary.trim() !== initialRef.current.summary.trim() ||
    date.trim() !== initialRef.current.date.trim() ||
    category.trim() !== initialRef.current.category.trim() ||
    JSON.stringify(blocks) !== JSON.stringify(initialRef.current.blocks);

  const { handleNavigate, modal, showModal } =
    useUnsavedChangesGuard(isDirty, { backFallback: '/articles' });

  const addBlock = () => setBlocks((b) => [...b, { id: Date.now() }]);
  const submitLabel = useMemo(() => (isEdit ? 'Сохранить' : 'Опубликовать'), [isEdit]);

  return (
    <div className="layout">
      <LeftSideBar />
      <div className="layout__main delete-line">
        <TopBar
          title={isEdit ? "Редактирование статьи" : "Создание статьи"}
          extraRightContent={
            <>
              <button
                className="btn btn--ghost"
                type="button"
                style={{ marginRight: 20 }}
                onClick={() => handleNavigate(-1)}
              >
                Назад
              </button>
              <button
                className="btn btn--primary"
                type="button"
                onClick={() => handleNavigate("/auth")}
              >
                Выйти
              </button>
            </>
          }
        />
        <div className="layout__content">
          <div className="container">
            <div className="article-title">
              <label>Название проекта</label>
              <input type="text" placeholder="Впишите" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="card create-article-form">
              <div className="article-grid">
                <div className="article-group">
                  <label>Краткое описание</label>
                  <input type="text" placeholder="Впишите" value={summary} onChange={(e) => setSummary(e.target.value)} />
                </div>
                <div className="article-group">
                  <label>Дата</label>
                  <input type="text" placeholder="Впишите дату или оставьте пустым" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="article-group">
                  <label>Выберите категорию</label>
                  <input type="text" placeholder="Категория" value={category} onChange={(e) => setCategory(e.target.value)} />
                </div>
              </div>

              <div className="article-blocks">
                {blocks.map((block) => (
                  <div key={block.id} className="article-block">
                    <div className="block-inputs">
                      <input type="text" placeholder="Добавить содержание" defaultValue={block.content || ''} />
                      <input type="text" placeholder="Добавить заголовок" defaultValue={block.title || ''} />
                      <input type="text" placeholder="Укажите заголовок кейса" defaultValue={block.caseTitle || ''} />
                    </div>
                    <div className="form-editor">
                      <label>Описание блока</label>
                      <TextEditor placeholder="Впишите" />
                    </div>
                    <MockupsUploader title="Выберите медиа" />
                  </div>
                ))}
                <button className="create__blocks" type="button" onClick={addBlock}>
                  Создать блок
                </button>
              </div>

              <div className="article-actions">
                <button className="btn-submit" type="button">{submitLabel}</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <UnsavedChangesModal
          onConfirm={modal.onConfirm}
          onCancel={modal.onCancel}
        />
      )}
    </div>
  );
}
