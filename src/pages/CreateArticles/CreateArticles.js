import { useState, useMemo, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import './CreateArticles.css';
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar2/TopBar2';
import TextEditor from '../../components/TextEditor/Editor';
import MockupsUploader from '../../components/AddMockapps/AddMockapps';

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
      } catch {}
    })();
    return () => { alive = false };
  }, [isEdit, id]);

  const addBlock = () => setBlocks((b) => [...b, { id: Date.now() }]);

  const topTitle = useMemo(() => (isEdit ? 'Редактирование статьи' : 'Создание статьи'), [isEdit]);
  const submitLabel = useMemo(() => (isEdit ? 'Сохранить' : 'Опубликовать'), [isEdit]);

  return (
    <div className="layout">
      <LeftSideBar />
      <div className="layout__main delete-line">
        <TopBar title={topTitle} />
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
                <button className="create__blocks" onClick={addBlock}>
                  Создать блок
                </button>
              </div>

              <div className="article-actions">
                <button className="btn-submit">{submitLabel}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
