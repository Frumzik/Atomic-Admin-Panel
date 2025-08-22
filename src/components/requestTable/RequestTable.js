import './RequestTable.css';
import RequestRow from '../requestRow/RequestRow';

const COLUMN_PRESETS = {
  requests: [
    { id: 'num', header: 'Номер', className: 'col--fit' },
    { id: 'datetime', header: 'Время и дата', className: 'col--fit', sortable: true },
    { id: 'email', header: 'Почта', className: 'col--fit' },
    { id: 'telegram', header: 'Ник в телеграмме', className: 'col--fit' },
    { id: 'status', header: 'Статус', className: 'col--grow' },
    { id: 'actions', header: '', style: { width: 160 }, className: 'col--actions' },
  ],

  reviews: [
    { id: 'name', header: 'Имя', className: 'col--fit' },
    { id: 'company', header: 'Компания', className: 'col--fit' },
    { id: 'mark', header: 'Оценка', className: 'col--fit' },
    { id: 'review', header: 'Ваш отзыв', className: 'col--grow'},
    { id: 'status',  header: 'Статус',     className: 'col--status', style: { width: 220 } },
    { id: 'delete',  header: 'Удаление',   className: 'col--delete', style: { width: 80 } },
  ],
  cases: [
    { id: 'id',       header: 'ID',         className: 'col--fit' },
    { id: 'category', header: 'Категория',  className: 'col--fit' },
    { id: 'title',    header: 'Название',   className: 'col--fit' },
    { id: 'featured', header: 'На главную', className: 'col--grow' },
    { id: 'actions',  header: 'Удаление',   className: 'col--delete', style: { width: 100 } },
  ],
};
export default function RequestsTable({
  items,
  sort,
  onToggleSort,
  variant = 'requests',
  RowComponent = RequestRow,
  className = '',
  rowProps = {}, 
}) {
  const columns = COLUMN_PRESETS[variant] || COLUMN_PRESETS.requests;

  return (
    <div className={`table-wrap req-table--${variant} ${className}`}>
      <table className="req-table">
        <colgroup>
          {columns.map((c) =>
            c.style?.width
              ? <col key={c.id} style={c.style} />
              : <col key={c.id} className={c.className} />
          )}
        </colgroup>

        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.id} className={c.className} style={c.thStyle}>
                {c.sortable ? (
                  <button
                    type="button"
                    className={`th-sort ${sort?.dir === 'desc' ? 'is-desc' : 'is-asc'}`}
                    onClick={onToggleSort}
                  >
                    {c.header}
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M4.31881 5.54208L0.395266 1.61853C-0.0472314 1.17604 0.266164 0.419434 0.89195 0.419434H8.73904C9.36482 0.419434 9.67822 1.17603 9.23572 1.61853L5.31218 5.54208C5.03787 5.81639 4.59312 5.81639 4.31881 5.54208Z" fill="#25262D"/>
                    </svg>
                  </button>
                ) : (
                  c.header
                )}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <RowComponent key={item.id} item={item} {...rowProps}/>
          ))}
        </tbody>
      </table>
    </div>
  );
}

