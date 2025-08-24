import './ReviewPage.css';
import { useMemo, useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar2/TopBar2';
import RequestsTable from '../../components/requestTable/RequestTable';
import Pagination from '../../components/ui/Pagination';
import usePerPage from '../../hooks/perPage';
import ReviewRow from '../../components/requestRow/ReviewRow';

const INITIAL = [
    {
    id: '1',
    name: 'Ксения',
    company: 'Atomic code',
    mark: 4,
    review:
      'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах.Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах.',
    status: 'moderation',
  },
  {
    id: '2',
    name: 'Ксения',
    company: 'Atomic code',
    mark: 2,
    review:
      'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах…',
    status: 'moderation',
  },
    { id: '3', name:'Иван',   company:'Atomic code', mark:5, review:'...', status:'live' },
  { id: '4', name:'Иван',   company:'Atomic code', mark:3, review:'...', status:'live' },

  { id: '5', name:'Ольга',  company:'Atomic code', mark:4, review:'...', status:'archive' },
];

const ReviewPage = () => {
  const [items, setItems] = useState(INITIAL);
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'moderation';
  useEffect(() => {
  if (!params.get('tab')) setParams({ tab: 'moderation' }, { replace: true });
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);


  const filtered = useMemo(
    () => items.filter(r => r.status === tab),
    [items, tab]
  );

  const [page, setPage] = useState(1);
  useEffect(() => { setPage(1); }, [tab]);
  const perPage = usePerPage(80);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id) => {
    setItems(prev => prev.filter(r => r.id !== id));
  };

      const handleChangeStatus = (id, nextKey) => {
        setItems(prev =>
          prev.map(r => (r.id === id ? { ...r, status: nextKey } : r))
        );
      };
  return (
    <div className="layout">
      <LeftSideBar />

      <div className="layout__main">
        <TopBar
            tabs={[
              { key: 'moderation', label: 'На модерации', to: '/reviews?tab=moderation' },
              { key: 'live',       label: 'На сайте',     to: '/reviews?tab=live' },
              { key: 'archive',    label: 'Архив',        to: '/reviews?tab=archive' },
            ]}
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
            <div className="card">
                <RequestsTable
                items={slice}
                variant="reviews"
                RowComponent={ReviewRow}
                rowProps={{
                  onDelete: handleDelete,
                  onChangeStatus: handleChangeStatus,
                  activeTab: tab,
                }}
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
};

export default ReviewPage;
