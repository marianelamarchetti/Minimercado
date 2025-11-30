import axios from 'axios';

// Base URLs
const API_URL_AUTH = '/auth';
const API_URL_PRODUCTS = '/products';
const API_URL_ORDERS = '/orders';
const API_URL_CATEGORIES = '/categories';

// Crear instancia de axios con baseURL
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // aquí va la parte común de todas las rutas
});

// Interceptor para enviar token automáticamente en pedidos y productos protegidos
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token'); // Token guardado al hacer login
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Auth
export const login = (email, password) => api.post(`${API_URL_AUTH}/login`, { email, password });
export const register = (data) => api.post(`${API_URL_AUTH}/register`, data);

// Productos
export const getProducts = () => api.get(API_URL_PRODUCTS);
export const getProductById = (id) => api.get(`${API_URL_PRODUCTS}/${id}`);
export const createProduct = (data) => api.post(API_URL_PRODUCTS, data);
export const updateProduct = (id, data) => api.put(`${API_URL_PRODUCTS}/${id}`, data);
export const deleteProduct = (id) => api.delete(`${API_URL_PRODUCTS}/${id}`);

export const getProductsByCategory = (category) =>
  api.get(`${API_URL_PRODUCTS}?category=${category}`); 

// Pedidos
export const getOrders = () => api.get(API_URL_ORDERS);
export const createOrder = (data) => api.post(API_URL_ORDERS, data);
export const updateOrder = (id, data) => api.put(`${API_URL_ORDERS}/${id}/status`, data);
export const deleteOrder = (id) => api.delete(`${API_URL_ORDERS}/${id}`);

// Categorías
export const getCategories = () => api.get(API_URL_CATEGORIES);
export const createCategory = (data) => api.post(API_URL_CATEGORIES, data);
export const updateCategory = (id, data) => api.put(`${API_URL_CATEGORIES}/${id}`, data);
export const deleteCategory = (id) => api.delete(`${API_URL_CATEGORIES}/${id}`);
