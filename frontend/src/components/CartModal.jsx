// src/components/CartModal.jsx
import React, { useState } from "react";
import '../styles/component/CartModal.scss';
import { useCart } from '../context/CartContext';
import ConfirmationModal from './ConfirmationModal';

const CartModal = () => {
  const { 
    showCart, 
    setShowCart, 
    cartItems, 
    handleAdd, 
    handleSubtract, 
    handleRemove, 
    total,
    clearCart   
  } = useCart();
  
  const [showConfirm, setShowConfirm] = useState(false);

  if (!showCart) return null;

  // Abrir modal de confirmación
  const handleConfirmClick = () => {
    setShowConfirm(true);
  };

  // Confirmar la compra
  const handleConfirm = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) { 
        alert("Debes iniciar sesión para confirmar la compra.");
        return; 
      }

      // Preparar datos a enviar al backend
      const itemsToSend = [...cartItems].map(item => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price || 0
      }));

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST", 
        headers: { 
          "Content-Type": "application/json", 
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ 
          items: itemsToSend, 
          total
        })
      });

      if (response.ok) {       
        clearCart();            // Limpiar carrito y cerrar modal
        setShowConfirm(false);  // Cerrar modal de confirmación
      } else { 
        const errorData = await response.json();
        console.error(errorData); 
        alert("Error al guardar la compra");
      }
    } catch (error) {
      console.error("Error al confirmar la compra:", error); 
      alert("Error al guardar la compra");
    }
  };

  // Cerrar modal de confirmación sin limpiar carrito
  const handleCloseConfirm = () => {
    setShowConfirm(false);
  };

  return (
    <>
      {/* Modal del carrito */}
      <div className="modal-overlay" onClick={() => setShowCart(false)}>
        <div className="modal-content cart-modal" onClick={e => e.stopPropagation()}>
          <div className="cart-header">
            <h3>Carrito de Compras</h3>
            <button className="close-btn" onClick={() => setShowCart(false)}>X</button>
          </div>

          {(!cartItems || cartItems.length === 0) ? (
            <p className="empty-cart">Tu carrito está vacío</p>
          ) : (
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-info">
                    <p className="item-name">{item.name}</p>
                    <p className="item-price">${item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button className="quantity-btn" onClick={() => handleSubtract(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="quantity-btn" onClick={() => handleAdd(item.id)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => handleRemove(item.id)}>🗑</button>
                </div>
              ))}
              <div className="totals">
                <div><span>Total:</span> <span>${total}</span></div>
              </div>
              <button className="confirm-btn" onClick={handleConfirmClick}>Confirmar compra</button>
            </div>
          )}
        </div>
      </div>

      {/* Modal de confirmación */}
      <ConfirmationModal
        show={showConfirm}
        onClose={handleCloseConfirm}
        onConfirm={handleConfirm}
        message="¿Estás seguro que deseas confirmar la compra?"
      />
    </>
  );
};

export default CartModal;



