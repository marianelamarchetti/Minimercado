import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';
import "../styles/page/Login.scss";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Intentando login con:", { email, password });

    try {
      const res = await login(email, password);
      console.log("Respuesta backend:", res.data);

      const { token, user } = res.data;

      loginUser({ user, token });

      if (user.role === 'admin') {
        console.log("Redirigiendo a /admin");
        navigate('/admin', { replace: true });
      } else {
        console.log("Redirigiendo a /home");
        navigate('/home', { replace: true });
      }

    } catch (err) {
      console.error('ERROR LOGIN COMPLETO:', err);
      console.error('Respuesta backend:', err.response?.data);

      setError(err.response?.data?.msg || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="logo">
          <img src="src/assets/logo.png" alt="Carrito" />
          <span>Minimercado</span>
        </div>

        <h2>Iniciar Sesión</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Correo</label>
          <input
            type="email"
            placeholder="minimercado@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
          />

          <label htmlFor="password">Contraseña</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <img
              src={showPassword ? '/src/assets/Contraseña_oculta.png' : '/src/assets/Contraseña_ver.png'}
              alt="Mostrar/ocultar contraseña"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <button type="submit">Ingresar</button>
        </form>

        <p>
          ¿No tienes cuenta?{' '}
          <span onClick={() => navigate('/register', { replace: true })} className="link">
            Regístrate
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

