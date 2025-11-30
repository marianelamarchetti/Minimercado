import { Router } from 'express';
import { createOrder, getOrders, updateOrderStatus, deleteOrder } from '../controllers/order.controller.js';
import { verifyToken, isAdmin } from '../middleware/auth.middleware.js';


const router = Router();
router.post('/', verifyToken, createOrder);
router.get('/', verifyToken, getOrders);
router.put('/:id/status', verifyToken, isAdmin, updateOrderStatus);
router.delete('/:id', verifyToken, isAdmin, deleteOrder);


export default router;