import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/component/promoCard.scss";

const PromoCard = ({ title, subtitle, image, background, badge, categoryId, filterName, onAdd }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onAdd) {
      onAdd(); 
    } else if (categoryId) {
      let url = `/category/${categoryId}`;
      if (filterName) url += `?filter=${encodeURIComponent(filterName)}`;
      navigate(url);
    }
  };

  return (
    <div className="promo-card" style={{ background }}>
      {badge && <div className="promo-badge">{badge}</div>}
      <div className="promo-content">
        <h3>{title}</h3>
        <p>{subtitle}</p>
        <button onClick={handleClick}>Comprar ahora</button>
      </div>
      <div className="promo-image">
        <img src={image} alt={title} />
      </div>
    </div>
  );
};

export default PromoCard;

