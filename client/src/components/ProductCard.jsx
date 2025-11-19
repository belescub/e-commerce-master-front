// client/src/components/ProductCard.jsx

import React from 'react';
// IMPORTANTE: Recuerda que no hay campo 'imageUrl' en tu modelo,
// por eso usamos una imagen placeholder.

function ProductCard({ product }) {
  // Asegúrate de que el producto tiene los campos correctos (name, price, _id)
  const { _id, name, price, stock } = product;
  const isAvailable = stock > 0;

  return (
    <div className="product-card">
      <img 
        src="https://via.placeholder.com/300x400?text=Ropa" 
        alt={name} 
        className="product-image"
      />
      <div className="product-info">
        <h3>{name}</h3>
        <p className="price">${price.toFixed(2)}</p>
        <p className={`stock ${isAvailable ? 'in-stock' : 'out-of-stock'}`}>
          {isAvailable ? `Stock: ${stock}` : 'AGOTADO'}
        </p>
        
        <div className="actions">
          {/* Botón para ver detalles - Navegará a /products/:id */}
          <button onClick={() => console.log(`Ir a detalles de ${_id}`)}>Ver Detalle</button>
          
          {/* Botón para añadir al carrito (usará el endpoint POST /cart/add) */}
          <button 
            disabled={!isAvailable} 
            onClick={() => console.log(`Añadir al carrito: ${_id}`)}
          >
            Añadir al Carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;