import { useState } from 'react';
import './RequestRow.css';

import RequestStatus from '../requestStatus/RequestStatus';
import RequestDetails from '../requestDetails/RequestDetails';

export default function RequestRow({ item }) {
  const [status, setStatus] = useState(item.status);
  const [open, setOpen] = useState(false);
  const num = `№${item.id}`;
  const dt = new Date(item.datetime).toLocaleString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const hasBrief = !!item.brief;

  return (
    <>
      <tr className="req-row">
        <td className="mono">{num}</td>
        <td>{dt}</td>
        <td>{item.email}</td>
        <td>{item.telegram}</td>
        <td>
          <RequestStatus value={status} onChange={setStatus} />
        </td>
        <td className="t-right">
          {hasBrief && (
            <button
              className={`link ${open ? 'is-open' : ''}`}
              onClick={() => setOpen(o => !o)}
            >
              {open ? 'Скрыть бриф' : 'Раскрыть бриф'}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
              >
                <path
                  d="M4.31881 5.54208L0.395266 1.61853C-0.0472314 1.17604 0.266164 0.419434 0.89195 0.419434H8.73904C9.36482 0.419434 9.67822 1.17603 9.23572 1.61853L5.31218 5.54208C5.03787 5.81639 4.59312 5.81639 4.31881 5.54208Z"
                  fill="#25262D"
                />
              </svg>
            </button>
          )}
        </td>
      </tr>

      {hasBrief && open && (
        <tr className="req-row-details">
          <td colSpan={6}>
            <RequestDetails brief={item.brief} />
          </td>
        </tr>
      )}
    </>
  );
}
