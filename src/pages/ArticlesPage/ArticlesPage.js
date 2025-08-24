import './ArticlesPage.css';
import { useMemo, useState, useEffect, useCallback, useDeferredValue } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar2/TopBar2';
import RequestsTable from '../../components/requestTable/RequestTable';
import Pagination from '../../components/ui/Pagination';
import usePerPage from '../../hooks/perPage';
import FilterSelect from '../../components/filterSelect/filterSelect';
import CaseRow from '../../components/caseRow/CaseRow';

const INITIAL = [
  { id: '40001', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40002', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40003', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40004', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40005', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40006', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40007', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40008', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40009', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40010', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40011', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40012', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40013', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40014', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40015', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40016', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40017', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40018', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40019', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40020', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40021', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40022', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40023', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40024', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40025', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40026', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40027', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40028', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40029', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40030', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40031', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40032', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40033', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40034', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40035', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40036', category: 'Моб.приложение', title: 'Как дела', featured: false },
  { id: '40037', category: 'Тг боты', title: 'Классный', featured: false },
  { id: '40038', category: 'Сайт', title: 'Привет Альберт', featured: false },
  { id: '40039', category: 'Моб.приложение', title: 'Как дела', featured: false },
];

const ALL_CATEGORIES_VALUE = '';

export default function ArticlesPage() {
  const [items, setItems] = useState(INITIAL);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState(ALL_CATEGORIES_VALUE);
  const navigate = useNavigate();

  const categories = useMemo(() => {
    const set = new Set(items.map(i => i.category).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'ru-RU'));
  }, [items]);

  const categoryOptions = useMemo(() => {
    const opts = [{ value: ALL_CATEGORIES_VALUE, label: 'Все категории' }, ...categories.map(c => ({ value: c, label: c }))];
    if (category && !categories.includes(category)) opts.push({ value: category, label: category });
    return opts;
  }, [categories, category]);

  const filtered = useMemo(() => {
    const q = (deferredQuery || '').trim().toLocaleLowerCase('ru-RU');
    const toLower = (s) => (s || '').toLocaleLowerCase('ru-RU');
    return items.filter(it => {
      const byCat = !category || it.category === category;
      const byQ = !q || toLower(it.title).includes(q);
      return byCat && byQ;
    });
  }, [items, deferredQuery, category]);

  const perPage = usePerPage(90);
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const pagedItems = useMemo(() => {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    return filtered.slice(start, end);
  }, [filtered, page, perPage]);

  useEffect(() => { setPage(1); }, [category, deferredQuery]);
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [page, totalPages]);

  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const handleEdit = useCallback((id) => {
    const item = items.find(i => i.id === id);
    navigate(`/articles/${id}/edit`, { state: { item } });
  }, [items, navigate]);

  const handleToggleFeatured = useCallback((id, value) => {
    setItems(prev => prev.map(i => (i.id === id ? { ...i, featured: !!value } : i)));
  }, []);

  const rowProps = useMemo(() => ({
    onDelete: handleDelete,
    onEdit: handleEdit,
    onToggleFeatured: handleToggleFeatured,
  }), [handleDelete, handleEdit, handleToggleFeatured]);

  return (
    <div className="layout">
      <LeftSideBar />
      <div className="layout__main">
        <TopBar title="Статьи" 
          extraRightContent={
                <>
                <button
                    className="btn btn--primary"
                    onClick={() => navigate("/auth")}
                >
                    Выйти
                </button>
                </>
            }
        />
        <div className="layout__content">
          <div className="container">
            <div className="cases-toolbar">
              <input
                className="input"
                type="search"
                aria-label="Поиск по названию"
                placeholder="Поиск по названию"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
              <div className="select-control">
                <FilterSelect
                  value={category}
                  onChange={(v) => setCategory(v)}
                  options={categoryOptions}
                />
              </div>
              <div className="createCaseBtn">
                <Link className="createCaseBtn" to="/articles/new">
                  Создать статью
                </Link>
              </div>
            </div>
            <div className="card">
              <RequestsTable
                items={pagedItems}
                variant="cases"
                RowComponent={CaseRow}
                rowProps={rowProps}
              />
            </div>
          </div>
        </div>
        <div className="pagination-bar">
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}
