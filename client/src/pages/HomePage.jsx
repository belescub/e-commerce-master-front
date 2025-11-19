// client/src/pages/HomePage.jsx

import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import axios from 'axios'; 


// CRÍTICO: Debe apuntar al puerto 3000 (el backend)
const API_URL = 'http://localhost:3000/api'; 

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Todo el código para cargar los productos debe estar AQUÍ dentro del useEffect
  useEffect(() => {
    async function loadProducts() {
      try {
        // La URL completa es http://localhost:3000/products
        const response = await axios.get(`${API_URL}/products`); 
        const data = response.data;
        
        // --- Lógica de Comprobación de Array ---
        let productArray = [];
        
        if (Array.isArray(data)) {
            // Caso 1: El backend devuelve directamente el array: [ {p1}, {p2} ]
            productArray = data;
        } else if (data && Array.isArray(data.products)) {
            // Caso 2: El backend envuelve el array: { products: [ {p1}, {p2} ] }
            productArray = data.products;
        } else {
            // Caso 3: No es un array (ej: error del backend, o base de datos vacía)
            console.warn("La API no devolvió un array. Datos recibidos:", data);
        }

        setProducts(productArray);
        setLoading(false);

      } catch (err) {
        // Muestra el error de conexión si el backend está apagado o falla
        console.error("Error al cargar productos:", err);
        setError("Error al obtener los datos. ¿Está el backend (puerto 3000) corriendo?");
        setLoading(false);
      }
    }
    
    // Ejecuta la función de carga cuando el componente se monta
    loadProducts();
    
  }, []); // El array vacío asegura que se ejecuta solo una vez al inicio

  // -------------------------------------------------------------------
  // La lógica de renderizado (return) va aquí
  // -------------------------------------------------------------------

  if (loading) {
    return <h2>Cargando productos...</h2>;
  }

  if (error) {
    return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;
  }
  
  // Si no hay productos después de cargar (base de datos vacía)
  if (products.length === 0) {
      return <h2 style={{ textAlign: 'center' }}>No hay productos disponibles en la tienda.</h2>;
  }

  return (
    <div className="home-page">
      <h1>Catálogo de Ropa</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} /> 
        ))}
      </div>
    </div>
  );
}

export default HomePage;