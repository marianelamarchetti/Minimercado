import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import React from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import UserHome from './pages/UserHome';
import CategoryPage from './pages/CategoryPage';
import SearchResults from './pages/SearchResults';
import AdminHome from './pages/AdminHome';
import { useAuth } from './context/AuthContext';
import Layout from './components/layout';
import CartModal from './components/CartModal';
import { useCart } from './context/CartContext';

function App() {
  const { user, loading } = useAuth();
  const { showCart } = useCart(); 

  if (loading) return <div>Cargando...</div>;

  return (
    <Router>
      {/* CartModal a nivel global */}
      {showCart && <CartModal />}

      <Routes>
        {/* Login y registro */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas de usuario */}
        <Route
          path="/home"
          element={
            user?.role === 'user' ? (
              <Layout>
                <UserHome />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/category/:id"
          element={
            user?.role === 'user' ? (
              <Layout>
                <CategoryPage />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/search"
          element={
            user?.role === 'user' ? (
              <Layout>
                <SearchResults />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            user?.role === 'admin' ? <AdminHome /> : <Navigate to="/login" replace />
          }
        />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

