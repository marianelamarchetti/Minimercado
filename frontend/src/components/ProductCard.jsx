import React from 'react';
import '../styles/component/ProductCard.scss';

const ProductCard = ({ product, onAdd, promo }) => {
  console.log('Producto recibido:', product);
  console.log('URL de la imagen:', product?.image);

  // Construir URL correcta
  let imageUrl = '/placeholder.png';
  if (product?.image) {
    const cleanPath = product.image.replace(/\\/g, '/');
    imageUrl = `http://localhost:5000${cleanPath.startsWith('/') ? '' : '/'}${cleanPath}`;
  }

  return (
    <div className={`product-card ${promo ? 'promo' : ''}`}>
      <img src={imageUrl} alt={product?.name} />
      <h3>{product?.name}</h3>
      <p>${product?.price}</p>
      <button onClick={() => onAdd(product)}>Agregar al carrito</button>
    </div>
  );
};

export default ProductCard;
