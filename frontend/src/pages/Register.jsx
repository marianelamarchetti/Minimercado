import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';
import "../styles/page/Register.scss";


const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(form);
            navigate('/login', { replace: true });
        } catch (err) {
            console.log(err.response?.data || err.message);
            setError('Error al registrarse');
        }
    };

    return (
        <div className="register-page">
            <div className="login-container">
                <div className="logo">
                <img src="src/assets/logo.png" alt="Carrito" />
                <span>Minimercado</span>
                </div>

                <h2>Registro de Usuario</h2>

                {error && <p className="error">{error}</p>}

                <form onSubmit={handleSubmit}>
                <label htmlFor="name">Nombre</label>
                <input
                    name="name"
                    placeholder="Minimercado"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="email">Correo electrónico</label>
                <input
                    name="email"
                    type="email"
                    placeholder="minimercado@gmail.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="username"
                />

                <label htmlFor="password">Contraseña</label>
                <div className="password-wrapper">
                    <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete="new-password"
                    />
                    <img
                    src={showPassword ? '/src/assets/Contraseña_oculta.png' : '/src/assets/Contraseña_ver.png'}
                    alt="Mostrar/ocultar contraseña"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    />
                </div>

                <label htmlFor="address">Dirección</label>
                <input
                    name="address"
                    placeholder="Mitre877"
                    value={form.address}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Registrarse</button>
                </form>

                <p>
                ¿Ya tienes cuenta?{' '}
                <span onClick={() => navigate('/login', { replace: true })} className="link">
                    Inicia Sesión
                </span>
                </p>
            </div>
        </div>
    );
};

export default Register;
