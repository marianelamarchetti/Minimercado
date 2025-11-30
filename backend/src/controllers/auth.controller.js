import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from '../models/index.js';


dotenv.config();


export const register = async (req, res) => {
    const { name, email, password, address } = req.body;
    if (!name || !email || !password) return res.status(400).json({ msg: 'Faltan datos' });


    try {
        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ msg: 'El usuario ya existe' });


        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashed, address });
        return res.json({ msg: 'Usuario creado', user: { id: user.id, name: user.name, email: user.email } });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
};


export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: 'Faltan datos' });


    try {
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(400).json({ msg: 'Usuario no encontrado' });


        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).json({ msg: 'Contraseña incorrecta' });


        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        return res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
};