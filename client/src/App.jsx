// client/src/App.jsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage'; // Importamos la página principal
import Navbar from './components/Navbar'; // Un componente de navegación (lo crearemos después)
import RegisterPage from './pages/RegisterPage'; // Importamos la página de registro
import LoginPage from './pages/LoginPage';

function App() {
  return (
    // BrowserRouter permite la navegación
    <BrowserRouter>
      {/* Navbar se muestra en todas las páginas */}
      <Navbar /> 
      
      {/* Routes define los caminos (paths) */}
      <Routes>
        {/* Ruta principal: Muestra la HomePage en la URL raíz "/" */}
        <Route path="/" element={<HomePage />} /> 
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} /> 
    
        {/* Rutas futuras que añadiremos: */}        
        <Route path="/products/:id" element={<h1>Detalle del Producto</h1>} />
        <Route path="/cart" element={<h1>Carrito de Compras</h1>} />
        
        {/* Agrega aquí rutas para editar productos (solo admin) */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;