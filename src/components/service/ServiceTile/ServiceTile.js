import React from 'react';
import './ServiceTile.css';

const ServiceTile = ({ item, active, onClick }) => {
  return (
    <button
      type="button"
      className={`service-tile ${active ? 'is-selectable' : ''}`}
      onClick={onClick}
      title={item.name}
    >
      <span className="service-tile__icon">
        {item.icon ? <img src={item.icon} alt="" /> : null}
      </span>
      <span className="service-tile__name">{item.name}</span>
    </button>
  );
};

export default ServiceTile;
