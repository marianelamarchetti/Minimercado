import React, { useState } from "react";
import AdminProduct from "../components/AdminProduct";
import AdminOrders from "../components/AdminOrder";
import AdminCategories from "../components/AdminCategories"; 
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/page/AdminHome.scss";

const AdminHome = () => {
  const [view, setView] = useState("products"); 
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <header className="admin-header">
        <div className="admin-header-title">
          <div className="logo">
            <img src="src/assets/logo.png" alt="Carrito" />
            <span>MINIMERCADO</span>
          </div>
          <h1>Panel de Administración</h1>
        </div>

        <div className="admin-header-right">
          <button className="logout-btn" onClick={handleLogout}>
            Cerrar sesión
          </button>
          <span className="user-name">Hola, {user?.name}</span>
        </div>
      </header>

      <nav className="admin-nav">
        <button
          className={view === "products" ? "active" : ""}
          onClick={() => setView("products")}
        >
          Productos
        </button>
        <button
          className={view === "orders" ? "active" : ""}
          onClick={() => setView("orders")}
        >
          Pedidos
        </button>
        <button
          className={view === "categories" ? "active" : ""}
          onClick={() => setView("categories")}
        >
          Categorías
        </button>
      </nav>

      <main className="admin-main">
        {view === "products" && <AdminProduct />}
        {view === "orders" && <AdminOrders />}
        {view === "categories" && <AdminCategories />} 
      </main>
    </div>
  );
};

export default AdminHome;

