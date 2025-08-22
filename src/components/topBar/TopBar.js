import { NavLink } from 'react-router-dom';
import React, { Fragment } from 'react';
import './TopBar.css';

const TopBar = ({ title, tabs = [] }) => {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="topbar__left">
          <h1 className="topbar__title">{title}</h1>
          {tabs.length > 0 && (
            <nav className="topbar__tabs">
            {tabs.map((t, i) => (
                <Fragment key={t.to || t.label}>
                {i > 0 && <span className="tab-sep" aria-hidden="true">/</span>}
                <NavLink
                    to={t.to}
                    className={({ isActive }) => (isActive ? 'tab is-active' : 'tab')}
                >
                    {t.label}
                </NavLink>
                </Fragment>
            ))}
            </nav>
          )}
        </div>
        <div className="topbar__right">
          <button className="btn btn--primary">Выйти</button>
        </div>
      </div>
    </header>
  );
};
export default TopBar;