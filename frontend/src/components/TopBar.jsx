import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import carritoLogo from "../assets/logo.png";
import "../styles/component/topbar.scss";

const TopBar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="brand" onClick={() => navigate("/home")}>
          <img src={carritoLogo} alt="Logo Minimercado" className="logo" />
          <h1>MINIMERCADO</h1>
        </div>
      </div>

      <div className="topbar-right">
        {user && <span className="user-name">Hola, {user.name}</span>}

        {/* Botón de cerrar sesión */}
        {user && (
          <button className="logout-btn" onClick={handleLogout}>
            Cerrar sesión
          </button>
        )}
      </div>
    </div>
  );
};

export default TopBar;
