import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const verifyToken = (req, res, next) => {
    const header = req.headers['authorization'];
    const token = header && header.split(' ')[1];
    if (!token) return res.status(403).json({ msg: 'Token requerido' });


    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, role }
        next();
    } catch (error) {
        return res.status(401).json({ msg: 'Token inválido' });
    }
};


export const isAdmin = (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: 'No autenticado' });
    if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Acceso denegado' });
    next();
};