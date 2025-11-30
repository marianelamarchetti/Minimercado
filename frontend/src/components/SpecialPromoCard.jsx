import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/component/specialPromoCard.scss';
import lacteosImg from '../assets/lacteos.jpg';

const SpecialPromoCard = ({ categoryId, filterName = "leche" }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navega a la categoría con el filtro correspondiente
    navigate(`/category/${categoryId}?filter=${filterName}`);
  };

  return (
    <div
      className="special-promo-card"
      style={{ backgroundImage: `url(${lacteosImg})` }}
    >
      <div className="special-promo-content">
        <div className="promo-main-text">30%</div>
        <div className="promo-subtext">de descuentos en leches</div>
        <button className="promo-button" onClick={handleClick}>
          Ver Lácteos
        </button>
      </div>
    </div>
  );
};

export default SpecialPromoCard;
