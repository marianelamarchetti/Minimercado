import React from "react";
import { useNavigate } from "react-router-dom";
import PromoCard from "../components/PromoCard";
import SpecialPromoCard from "../components/SpecialPromoCard";
import DecorativeBanner from "../components/DecorativeBanner";
import Gallery from "../components/Gallery";
import Header from "../components/Header"; 
import vinoImg from "../assets/vino.png";
import pastaImg from "../assets/pasta.png";
import { useCart } from "../context/CartContext";

const UserHome = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handlePromoClick = (categoryId, filterName) => {
    navigate(`/category/${categoryId}?filter=${filterName}`);
  };

  return (
    <>
      <Header />

      <div className="promo-container">
        <PromoCard
          title={
            <>
              Pastas <br /> Favoritas
            </>
          }
          subtitle="Con hasta 20% de descuento"
          image={pastaImg}
          background="linear-gradient(to bottom, #f9dcdc, #d94242)"
          onAdd={() => handlePromoClick(1, "fideos")}
        />

        <PromoCard
          title={
            <>
              Vinos de <br /> Mesa
            </>
          }
          subtitle="Hasta 25% OFF"
          image={vinoImg}
          background="linear-gradient(to bottom, #f9c77c, #8b2e00)"
          badge="-25%"
          onAdd={() => handlePromoClick(2, "vino")}
        />
      </div>

      <DecorativeBanner />

      <SpecialPromoCard categoryId={4} filterName="leche" onAdd={addToCart} />

      <Gallery />
    </>
  );
};

export default UserHome;
