import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/component/Header.scss";
import carritoImg from "../assets/carrito-logo.png";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h2>Bienvenido a tu Minimercado Online</h2>
          <p className="subtitle">
            Compra fácil, <span className="blue-word">rápido</span> y seguro.
          </p>
        </div>

        <div className="header-right">
          <img
            src={carritoImg}
            alt="Carrito con mercadería"
            className="header-cart"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;

