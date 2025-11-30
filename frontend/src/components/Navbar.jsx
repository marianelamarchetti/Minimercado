import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/component/navbar.scss";

const Navbar = () => {
  const navigate = useNavigate();
  const { totalItems, setShowCart } = useCart();
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false); //menú hamburguesa

  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(query.trim())}`);
      setMenuOpen(false); // cerrar menú si está abierto en móvil
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/categories");
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error al cargar categorías:", err);
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  return (
    <nav className="navbar">
      <div
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menú"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menú de categorías */}
      <div className={`nav-left ${menuOpen ? "open" : ""}`}>
        <button
          onClick={() => {
            navigate("/home");
            setMenuOpen(false);
          }}
          className="category-btn home-btn"
        >
          Inicio
        </button>

        {categories.length > 0 ? (
          categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                navigate(`/category/${cat.id}`);
                setMenuOpen(false);
              }}
              className="category-btn"
            >
              {cat.name}
            </button>
          ))
        ) : (
          <span className="loading-text">Cargando...</span>
        )}
      </div>

      {/*Buscador */}
      <div className="nav-center">
        <input
          type="text"
          className="nav-search"
          placeholder="Buscar productos..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="search-btn" onClick={handleSearch}>
          Buscar
        </button>
      </div>

      {/*Carrito */}
      <div className="nav-right">
        <button className="cart-btn" onClick={() => setShowCart(true)}>
          🛒
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
