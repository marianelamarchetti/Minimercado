import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";
import { useCart } from "../context/CartContext";

const CategoryPage = () => {
  const { id } = useParams(); 
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const filterName = query.get("filter");

  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();

        // Filtra por categoryId
        let filtered = res.data.filter((p) => p.categoryId.toString() === id);
        console.log("Productos después de filtrar por categoryId:", filtered);

        // Filtra por palabra clave si existe
        if (filterName) {
          filtered = filtered.filter((p) =>
            p.name.toLowerCase().includes(filterName.toLowerCase())
          );
          console.log("Productos después de filtrar por filterName:", filtered);
        }

        setProducts(filtered);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };

    fetchProducts();
  }, [id, filterName]);

  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => addToCart(p)}
            promo={!!filterName} // marca como promo si viene filterName
          />
        ))
      ) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          No hay productos en esta categoría.
        </p>
      )}
    </div>
  );
};

export default CategoryPage;
