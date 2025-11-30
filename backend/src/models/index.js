// central loader of models and relationships
import { sequelize } from '../../db.js';
import { User } from './user.js';
import { Category } from './category.js';
import { Product } from './product.js';
import { Order } from './order.js';
import { OrderItem } from './orderItems.js';


// RELATIONS
User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });


Category.hasMany(Product, { foreignKey: 'categoryId' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });


Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });


Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });


export {
sequelize,
User,
Category,
Product,
Order,
OrderItem
};