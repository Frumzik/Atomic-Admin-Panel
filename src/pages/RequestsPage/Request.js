import './Request.css';
import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar/TopBar';
import RequestsTable from '../../components/requestTable/RequestTable';
import Pagination from '../../components/ui/Pagination';
import usePerPage from '../../hooks/perPage';

const MOCK = [
  {
    id: 1234,
    datetime: '2019-01-05T11:20:00Z',
    email: 'quiz@yandex.ru',
    telegram: '@aaa',
    status: 'Новая',
    brief: {
      lastName: 'Каренович',
      firstName: 'Альберт',
      category: 'Интернет магазин',
      realization: 'Мобильное приложение',
      description:
        'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах. ' +
        'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах. ' +
        'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах. ' +
        'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах. ' +
        'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах.',
      budget: '500 000₽',
      launchDate: '05.02.2025',
      users: '495 960',
      created: '17 сентября 2024 г., 19:45',
    },
  },
  { id: 2354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 2454, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 2554, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 2654, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 2754, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 2854, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 2954, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 1054, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 3354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 4354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 5354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 6354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  

  { id: 7355, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7356, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7357, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7358, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7359, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7350, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7351, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7352, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 7353, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 73541, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 73542, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 73543, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
  { id: 73544, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73545, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73546, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73547, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73548, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73549, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73540, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73154, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73254, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73454, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73554, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73654, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73754, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73854, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73954, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 73054, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 71354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },
{ id: 72354, datetime: '2012-01-05T11:20:00Z', email: 'quiz@yandex.ru', telegram: '@bbb', status: 'Новая' },

  {
    id: 1235,
    datetime: '2019-01-05T11:20:00Z',
    email: 'quiz@yandex.ru',
    telegram: '@aaa',
    status: 'Новая',
    brief: {
      lastName: 'Каренович',
      firstName: 'Альберт',
      category: 'Интернет магазин',
      realization: 'Мобильное приложение',
      description: 'Мобильное приложение — это программное обеспечение, разработанное специально для работы на мобильных устройствах: смартфонах, планшетах и других гаджетах.',
      budget: '500 000₽',
      launchDate: '05.02.2025',
      users: '495 960',
      created: '17 сентября 2024 г., 19:45',
    },
  },
];

const Request = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({ key: 'datetime', dir: 'desc' });

  const perPage = usePerPage(80);

  const location = useLocation();
  const activeTab = location.pathname === '/brief' ? 'withBrief' : 'plain';

  const filtered = useMemo(() => {
    if (activeTab === 'withBrief') {
      return MOCK.filter((item) => !!item.brief);
    }
    return MOCK;
  }, [activeTab]);

  const sorted = useMemo(() => {
    const data = [...filtered];
    if (sort.key === 'datetime') {
      data.sort((a, b) =>
        sort.dir === 'desc'
          ? new Date(b.datetime) - new Date(a.datetime)
          : new Date(a.datetime) - new Date(b.datetime)
      );
    }
    return data;
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const slice = sorted.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="layout">
      <LeftSideBar />

      <div className="layout__main">
        <TopBar
          title="Заявки"
          tabs={[
            { label: 'просто заявки', to: '/requests' },
            { label: 'с брифом', to: '/brief' },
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
                sort={sort}
                onToggleSort={() =>
                  setSort((s) => ({ key: 'datetime', dir: s.dir === 'desc' ? 'asc' : 'desc' }))
                }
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

export default Request;
