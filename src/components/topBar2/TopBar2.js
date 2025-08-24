import { Link, useSearchParams, useLocation, useNavigate  } from 'react-router-dom';
import React from 'react';
import './TopBar2.css';


  const getKey = (t) => {
    if (t.key) return t.key;
    try {
      const u = new URL(t.to, window.location.origin);
      return u.searchParams.get('tab') || u.pathname;
    } catch {
      return t.to;
    }
  };

const TopBar = ({ title, tabs = [], activeKey, extraRightContent }) => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const current = activeKey ?? params.get('tab') ?? pathname;
  
  return (
    <header className="top-bar">
      <div className="top-bar-inner">
        <div className="top-bar-left">
          {title && <h1 className="top-bar-title">{title}</h1>}
          {!!tabs.length && (
            <nav className="top-bar-tabs" role="tablist">
              {tabs.map((t) => {
                const key = getKey(t);
                return (
                  <Link
                    key={key}
                    to={t.to}
                    className={`top-bar-tab ${current === key ? 'active' : ''}`}
                    role="tab"
                    aria-selected={current === key}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
        <div className="top-bar-right">
          {extraRightContent}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
