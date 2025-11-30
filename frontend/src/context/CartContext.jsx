import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Agregar producto al carrito y abrir modal
  const addToCart = (product) => {
    const imageUrl = product.image
      ? `http://localhost:5000${product.image.replace(/\\/g, "/")}`
      : "/placeholder.png";

    // Actualizar carrito
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1, image: imageUrl }];
      }
    });
  };

  // Función para aumentar la cantidad de un producto en el carrito
  const handleAdd = (id) =>
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  // Función para disminuir la cantidad de un producto
  const handleSubtract = (id) =>
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    );

  // Función para eliminar un producto del carrito
  const handleRemove = (id) =>
    setCartItems((prev) => prev.filter((item) => item.id !== id));

  //Limpiar carrito
  const clearCart = () => {
    setCartItems([]);   // Vacía todos los productos
    setShowCart(false); // Opcional: cerrar modal
  };

  // Calcular total del carrito
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  // Calcular cantidad total de productos
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems, // Lista de productos en carrito
        showCart,  // Estado de visibilidad del modal/carrito
        setShowCart,  // Función para abrir/cerrar modal
        addToCart,  // Agregar producto
        handleAdd,  // Aumentar cantidad
        handleSubtract, // Disminuir cantidad
        handleRemove,   // Eliminar producto
        total,
        totalItems,   // Cantidad total de productos
        clearCart, // Limpiar carritos
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
