import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const query = params.get("query") || "";

  const [products, setProducts] = useState([]);
  const { addToCart } = useCart(); 
  const { user } = useAuth();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await getProducts();
      setProducts(res.data);
    };
    fetchProducts();
  }, []);

  const displayedProducts = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleAdd = (product) => {
    if (!user) {
      // Solo redirige si intentan agregar al carrito sin estar logueado
      alert("Debes iniciar sesión para agregar productos al carrito.");
      navigate("/login");
      return;
    }
    addToCart(product);
  };

  return (
    <div className="product-grid">
      {displayedProducts.length > 0 ? (
        displayedProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={() => handleAdd(product)}
          />
        ))
      ) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          No se encontraron productos.
        </p>
      )}
    </div>
  );
};

export default SearchResults;

