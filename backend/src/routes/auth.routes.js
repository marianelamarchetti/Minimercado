import { Router } from 'express';
import { register, login } from '../controllers/auth.controller.js';
import { verifyToken, isAdmin } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/register', register);          // pública
router.post('/login', login);                // pública
router.get('/profile', verifyToken);         // usuario logueado
router.get('/admin/dashboard', verifyToken, isAdmin); // solo admin

export default router;

