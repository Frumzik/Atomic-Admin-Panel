import './Pagination.css';

export default function Pagination({ page, totalPages, onChange }) {
  const pages = [];
  for (let p = 1; p <= totalPages; p++) pages.push(p);

  const visible = pages.filter(p =>
    p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );
  const withDots = [];
  visible.forEach((p, i) => {
    if (i && p - visible[i - 1] > 1) withDots.push('…');
    withDots.push(p);
  });

  return (
    <div className="pagination">
      {withDots.map((p, i) => p === '...'
        ? <span key={`d${i}`} className="pagination__dots">…</span>
        : <button
            key={p}
            className={`pagination__item ${p === page ? 'is-active' : ''}`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
      )}
    </div>
  );
}
