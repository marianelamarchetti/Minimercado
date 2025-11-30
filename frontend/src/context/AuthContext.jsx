import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect para cargar usuario y token desde localStorage al iniciar la app
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    console.log('storedUser:', storedUser);
    console.log('storedToken:', storedToken);
    if (storedUser && storedToken) {
        const parsedUser = JSON.parse(storedUser);
        console.log('parsedUser:', parsedUser);
        setUser(parsedUser);
        setToken(storedToken);
    }
    setLoading(false);
    }, []);

  // Función para iniciar sesión
  const loginUser = ({ user, token }) => {
    setUser(user);
    setToken(token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  };

  // Función para cerrar sesión
  const logoutUser = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Proveer el contexto a los componentes hijos
  return (
    <AuthContext.Provider value={{ user, token, loginUser, logoutUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);




