import './CreateCases.css';
import { useState, useMemo, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { useUnsavedChangesGuard } from "../../hooks/useUnsavedChangesGuard";
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar2/TopBar2';
import TextEditor from '../../components/TextEditor/Editor';
import KrestIcon from '../../assets/icons/krest.svg';
import MockupsUploader from '../../components/AddMockapps/AddMockapps';
import UnsavedChangesModal from '../../components/modals/UnsavedChangesModal/UnsavedChangesModal';

export default function CreateCases() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const state = useMemo(() => location.state || {}, [location.state]);
  const seed = useMemo(() => state.item || {}, [state]);
  const isEdit = !!id;
  const [title, setTitle] = useState(seed.title || '');
  const [summary, setSummary] = useState('');
  const [projectLink, setProjectLink] = useState('');
  const [year, setYear] = useState('');
  const [categories, setCategories] = useState(seed.category || '');
  const [services, setServices] = useState('');
  const [tech, setTech] = useState('');
  const [articleRef, setArticleRef] = useState('');
  const [categoryRef, setCategoryRef] = useState('');
  const [results, setResults] = useState([{ name: '', value: '' }]);
  const isDirty =
    !!title.trim() ||
    !!summary.trim() ||
    !!projectLink.trim() ||
    !!year.trim() ||
    !!categories.trim() ||
    !!services.trim() ||
    !!tech.trim() ||
    !!articleRef.trim() ||
    !!categoryRef.trim() ||
    results.some((r) => r.name.trim() || r.value.trim());

    const { handleNavigate, modal, showModal } = useUnsavedChangesGuard(isDirty);

  useEffect(() => {
    if (seed?.id && !id) navigate(`/cases/${seed.id}/edit`, { replace: true });
  }, [seed, id, navigate]);

  useEffect(() => {
    if (!isEdit) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/cases/${id}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!alive) return;
        setTitle(data.title || '');
        setSummary(data.summary || '');
        setProjectLink(data.projectLink || '');
        setYear(data.year || '');
        setCategories(data.categories || data.category || '');
        setServices(data.services || '');
        setTech(data.tech || '');
        setArticleRef(data.articleRef || '');
        setResults(Array.isArray(data.results) && data.results.length ? data.results : [{ name: '', value: '' }]);
      } catch {}
    })();
    return () => { alive = false };
  }, [isEdit, id]);

  const addResult = () => setResults((r) => [...r, { name: '', value: '' }]);
  const handleChange = (index, field, value) => {
    const next = [...results];
    next[index][field] = value;
    setResults(next);
  };
  const submitLabel = useMemo(() => (isEdit ? 'Сохранить' : 'Опубликовать'), [isEdit]);

  return (
    <div className="layout">
      <LeftSideBar />
      <div className="layout__main delete-line">
      <TopBar
          title={isEdit ? "Редактирование кейса" : "Создание кейса"}
          extraRightContent={
            <>
              <button
                className="btn btn--ghost"
                style={{ marginRight: 20 }}
                onClick={() => handleNavigate(-1)}
              >
                Назад
              </button>
              <button
                className="btn btn--primary"
                onClick={() => handleNavigate("/auth")}
              >
                Выйти
              </button>
            </>
          }
        />
        <div className="layout__content">
          <div className="container">
            <div className="card create-case-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Заголовок</label>
                  <input type="text" placeholder="Впишите" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Краткое описание</label>
                  <input type="text" placeholder="Впишите" value={summary} onChange={(e) => setSummary(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Ссылка на проект</label>
                  <input type="text" placeholder="Впишите" value={projectLink} onChange={(e) => setProjectLink(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Год</label>
                  <input type="text" placeholder="Впишите" value={year} onChange={(e) => setYear(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Выберите фильтры</label>
                  <input type="text" placeholder="Категории" value={categories} onChange={(e) => setCategories(e.target.value)} />
                  <input type="text" placeholder="Услуги" value={services} onChange={(e) => setServices(e.target.value)} />
                  <input type="text" placeholder="Технологии" value={tech} onChange={(e) => setTech(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Привязать статью</label>
                  <input type="text" placeholder="Укажите заголовок статьи" value={articleRef} onChange={(e) => setArticleRef(e.target.value)} />
                <label>Смежные категории</label>
                  <input type="text" placeholder="Укажите заголовок статьи" value={categoryRef} onChange={(e) => setCategoryRef(e.target.value)} />
                </div>
                
              </div>

              <div className="form-results">
                <label style={{ cursor: 'pointer' }} onClick={addResult}>
                  Добавить результат <img src={KrestIcon} alt="KrestIcon" />
                </label>
                {results.map((result, index) => (
                  <div className="result-row" key={index}>
                    <input
                      type="text"
                      placeholder="Название"
                      value={result.name}
                      onChange={(e) => handleChange(index, 'name', e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Укажите результат"
                      value={result.value}
                      onChange={(e) => handleChange(index, 'value', e.target.value)}
                    />
                  </div>
                ))}
              </div>

              <div className="form-editor">
                <label>История проекта</label>
                <TextEditor placeholder="Впишите" />
              </div>

              <MockupsUploader
                title="Добавить мокапы"
                note="Примечание: загрузите картинки по порядку для отображения на сайте"
              />

              <div className="form-actions">
                <button className="btn-primary">{submitLabel}</button>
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
