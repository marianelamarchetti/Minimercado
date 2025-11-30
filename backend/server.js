// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { connectDB, sequelize } from './db.js';

// Importa modelos (con un index.js en models ya alcanza)
import './src/models/index.js';

// Importa rutas
import authRoutes from './src/routes/auth.routes.js';
import productRoutes from './src/routes/products.routes.js';
import orderRoutes from './src/routes/orders.routes.js';
import categoryRoutes from './src/routes/category.routes.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Carpeta estática para imágenes
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Rutas principales
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);

// Health check
app.get('/', (req, res) => {
    res.json({ msg: 'Supermercado API' });
});

// Puerto
const PORT = process.env.PORT || 5000;

// Inicializar servidor
const start = async () => {
    try {
        await connectDB();
        await sequelize.sync({ alter: true }); // Crea/actualiza tablas
        console.log('Tablas sincronizadas');

        app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

start();
