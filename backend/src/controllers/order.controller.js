import { Order, OrderItem, Product, User } from '../models/index.js';

// Crear una nueva orden
export const createOrder = async (req, res) => {
    const { items } = req.body; // items = [{ productId, quantity }]
    
    try {
        if (!items || items.length === 0) return res.status(400).json({ error: "No hay productos en la orden" });

        // 1️⃣ Calcular el total
        let total = 0;
        for (let item of items) {
            const product = await Product.findByPk(item.productId);
            if (!product) return res.status(404).json({ error: `Producto con id ${item.productId} no existe` });
            total += parseFloat(product.price) * item.quantity;
        }

        // 2️⃣ Crear la orden con usuario del token
        const order = await Order.create({ userId: req.user.id, total });

        // 3️⃣ Generar orderNumber tipo ORD-001
        const formattedNumber = String(order.id).padStart(3, '0');
        order.orderNumber = `ORD-${formattedNumber}`;
        await order.save();

        // 4️⃣ Crear los OrderItems
        for (let item of items) {
            const product = await Product.findByPk(item.productId);
            await OrderItem.create({
                orderId: order.id,
                productId: item.productId,
                quantity: item.quantity,
                price: product.price
            });
        }

        // 5️⃣ Traer la orden completa con User y OrderItems
        const newOrder = await Order.findByPk(order.id, {
            include: [
                { model: User, attributes: ["id", "name", "email", "address", "role"] },
                { model: OrderItem, include: [{ model: Product }] }
            ]
        });

        res.json({ msg: "Orden creada correctamente", order: newOrder });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener órdenes
export const getOrders = async (req, res) => {
    try {
        let orders;
        if (req.user.role === 'admin') {
            // Admin ve todas las órdenes
            orders = await Order.findAll({
                include: [
                    { model: User, attributes: ["id", "name", "email", "address", "role"] },
                    { model: OrderItem, include: [{ model: Product }] }
                ]
            });
        } else {
            // Usuario ve solo sus órdenes
            orders = await Order.findAll({
                where: { userId: req.user.id },
                include: [
                    { model: OrderItem, include: [{ model: Product }] }
                ]
            });
        }
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// Actualizar estado de la orden
export const updateOrderStatus = async (req, res) => {
    const { status } = req.body; // 'pendiente' | 'preparando' | 'entregado' | 'cancelado'
    
    try {
        let order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ msg: 'Pedido no encontrado' });

        order.status = status;
        await order.save();

        // Recargar la orden con usuario e items
        order = await Order.findByPk(req.params.id, {
            include: [
                { model: User, attributes: ["id", "name", "email", "role"] },
                { model: OrderItem, include: [{ model: Product }] }
            ]
        });

        res.json({ msg: 'Estado actualizado', order });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// Eliminar una orden
export const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ msg: 'Pedido no encontrado' });

        await order.destroy(); // ✅ Ahora solo deshabilita (deletedAt)
        res.json({ msg: 'Pedido deshabilitado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

